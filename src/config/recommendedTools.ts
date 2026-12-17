export interface RecommendedTool {
  id: string;
  nameKey: string;
  descKey: string;
  url: string;
  featured?: boolean;
}

export const RECOMMENDED_TOOLS: RecommendedTool[] = [
  {
    id: 'peiqian',
    nameKey: 'items.peiqian.name',
    descKey: 'items.peiqian.desc',
    url: 'https://xn--mes358aby2apfg.com/register?code=Fu5skIU7&cover=sfw',
    featured: true
  },
  {
    id: 'mojie',
    nameKey: 'items.mojie.name',
    descKey: 'items.mojie.desc',
    url: 'https://www.mojie.me/#/register?code=KI9CxWLz'
  },
  {
    id: 'efan',
    nameKey: 'items.efan.name',
    descKey: 'items.efan.desc',
    url: 'https://api.efanapi.com/aff.php?aff=7AFKM4S9'
  },
  {
    id: 'liangxinyun',
    nameKey: 'items.liangxinyun.name',
    descKey: 'items.liangxinyun.desc',
    url: 'https://xn--9kqz23b19z.com/#/register?code=VVVF99PJ'
  }
];
