# 功能名称：全局预警 (Global Price Monitor)

## 概览

| 字段     | 内容                           |
| -------- | ------------------------------ |
| 状态     | 已完成                         |
| 最后更新 | 2026-12-23 (rev4)              |
| 涉及层   | Popup / Background / Storage   |

分工：Popup 只读写配置；Background 负责判断、冷却、计数和弹通知；Content 只展示价格，不参与全局预警。

---

## 入口链路

| 步骤 | 位置         | 文件                                  | 行为                                                                  |
| ---- | ------------ | ------------------------------------- | --------------------------------------------------------------------- |
| 1    | UI 触发      | `src/popup/components/MenuCenter.tsx` | 右上角 `<Menu>` 图标点击，展开 ActionMenu                             |
| 2    | 菜单项点击   | `src/popup/components/MenuCenter.tsx` | 点击 "Global Price Monitor" → `navigate('/alert-settings')`           |
| 3    | 路由匹配     | `src/popup/router/index.tsx`          | Hash 路由 `/alert-settings`，lazy 加载 AlertSettings                  |
| 4    | 页面初始化   | `src/popup/pages/AlertSettings.tsx`   | `useEffect` 调用 `getGlobalAlerts()`，回填表单                        |
| 5    | 用户提交     | `src/popup/pages/AlertSettings.tsx`   | 点击 Save → `saveGlobalSettings()`                                    |
| 6    | 写入 Storage | `src/popup/pages/AlertSettings.tsx`   | `setGlobalAlerts({ bull, bear, step, enabled })`                      |
| 7    | 返回首页     | `src/popup/pages/AlertSettings.tsx`   | 1s 后 `navigate('/')`                                                 |

---

## 文件职责表

| 文件                                    | 层         | 职责                                                       | Storage Key                                |
| --------------------------------------- | ---------- | ---------------------------------------------------------- | ------------------------------------------ |
| `src/popup/components/MenuCenter.tsx`   | Popup      | 菜单入口，导航至预警配置页                                 | -                                          |
| `src/popup/router/index.tsx`            | Popup      | 路由定义，lazy 加载 AlertSettings                          | -                                          |
| `src/popup/pages/AlertSettings.tsx`     | Popup      | 预警配置页面，通过 `utils/local` 读写配置                  | `global_alerts`                            |
| `src/utils/local.ts`                    | 共享       | storage 读写函数                                           | `global_alerts` / `global_alerts_trigger`  |
| `src/background/assetWsHandler.ts`      | Background | 价格更新（WS 推送、快照）后调用 `checkGlobalAlerts()`      | -                                          |
| `src/background/globalAlertsChecker.ts` | Background | 比较涨跌幅与阈值、管理冷却期、弹出系统通知                 | `global_alerts_cooldown`（session）        |
| `src/background/globalAlertsManager.ts` | Background | settings 和 trigger 的缓存、衰减、有效阈值计算             | `global_alerts` / `global_alerts_trigger`  |
| `src/background/badge.ts`               | Background | （保留）收到 `ALERT_TRIGGERED` 消息时更新图标 Badge        | -                                          |

---

## Storage 数据结构

```typescript
// storage.local，key: 'global_alerts'（由 AlertSettings 写入，globalAlertsManager 读取并监听）
interface GlobalAlerts {
  bull: string; // 涨幅预警阈值，如 "10"（百分比），空或 "0" 表示不启用该方向
  bear: string; // 跌幅预警阈值，如 "5"（百分比），空或 "0" 表示不启用该方向
  step: string; // 追踪模式步长，如 "1"（每次触发后阈值递增）
  enabled: boolean; // 是否启用
}

// storage.local，key: 'global_alerts_trigger'（运行时仅由 globalAlertsManager 写入）
// 旧版为所有币种共用的单个 GlobalAlertsTrigger，加载时识别并清空；global_alerts 配置不受影响
type GlobalAlertsTriggerMap = Record<string, GlobalAlertsTrigger>; // symbol（大写）→ 计数

interface GlobalAlertsTrigger {
  upCount: number; // 上涨触发次数（用于计算有效阈值）
  downCount: number; // 下跌触发次数
  lastTriggerAt: number; // 最后触发时间戳（ms）
  lastDecayAt: number; // 最后衰减时间戳（ms）
}

// storage.session，key: 'global_alerts_cooldown'（由 globalAlertsChecker 维护）
// SW 被回收后仍保留，浏览器重启或扩展重载后清空
type GlobalAlertsCooldown = Record<string, number>; // symbol → 上次触发时间戳（ms）
```

---

## 触发规则

- 检查节流 3s；跳过 `price <= 0`（尚未取得行情）的资产
- 每个币种触发后冷却 15 分钟
- 同一次检查命中的多个币种合并为一条通知，文案分别标注各自阈值，如 `🚀 Up: BTC(>5%), ETH(>4%)`
- 触发计数按币种独立：BTC 触发只抬高 BTC 的阈值，不影响 ETH
- `global_alerts` 配置变更后清零所有币种的计数；15 分钟冷却不清空

## 阈值衰减逻辑

`globalAlertsManager.ts` 中的 `calcDecay()` 纯函数，对每个币种分别计算：

- **24h 未触发** → 归零
- **每 8h 衰减** → `upCount - 1`，`downCount - 1`（最小为 0）
- 两个计数都归零后删除该币种的记录
- 有效阈值 = 基础阈值 + `step × count`（追踪模式）

---

## 消息类型

全局预警在 Background 内部完成，不依赖跨端消息。

| 消息类型          | 发送方               | 接收方     | 说明                              |
| ----------------- | -------------------- | ---------- | --------------------------------- |
| `ALERT_TRIGGERED` | ——（保留，暂未使用） | Background | 预留：设置图标 Badge 为红色警示   |
| `ALERT_CLEAR`     | ——（保留，暂未使用） | Background | 预留：清除图标 Badge              |

---

## 数据流时序图 [实现版]

```mermaid
sequenceDiagram
    participant U as 用户
    participant AS as AlertSettings.tsx
    participant S as chrome.storage
    participant GAM as globalAlertsManager.ts
    participant GAC as globalAlertsChecker.ts
    participant WS as assetWsHandler.ts

    U->>AS: 填写 bull/bear/step，点击 Save
    AS->>S: setGlobalAlerts()
    S-->>GAM: storage.onChanged 更新 _settings，清零所有计数

    loop 每次价格更新
        WS->>GAC: checkGlobalAlerts(list)（3s 节流）
        GAC->>S: 首次检查时加载冷却时间、配置和计数
        GAC->>GAM: decayTriggers(now) / getEffectiveThresholds(symbol)
        GAM-->>GAC: 返回该币种的 effectiveBull、effectiveBear
        GAC->>GAC: 比较 change 与阈值，检查 15min 冷却期
    end

    GAC->>U: chrome.notifications.create（系统桌面通知）
    GAC->>GAM: recordTriggers(upTokens, downTokens, now)
    GAM->>S: 写入 global_alerts_trigger
    GAC->>S: 写入 global_alerts_cooldown
```

---

## 已知问题 / 待优化

- [ ] 锁屏时会断开 WS，Chrome 失焦时会暂停重试，这些场景下可能漏报
- [ ] `ALERT_TRIGGERED` / `ALERT_CLEAR` 为保留功能，暂无发送方，Badge 更新路径待后续实现
