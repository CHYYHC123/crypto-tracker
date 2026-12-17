// 默认展示股票（美股七姐妹 Magnificent 7）
const DEFAULT_STOCKS: string[] = ['AAPL', 'GOOGL', 'AMZN', 'NVDA', 'TSLA'];

// 热门股票（美股七姐妹 Magnificent 7）
const POPULAR_STOCKS = ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'NVDA', 'META', 'TSLA'] as const;

const DEFAULT_STOCKS_SET = new Set(DEFAULT_STOCKS);

export { DEFAULT_STOCKS, POPULAR_STOCKS, DEFAULT_STOCKS_SET };
