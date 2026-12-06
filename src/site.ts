export interface SectionMeta {
  title: string;
  num: string;
  subtitle: string;
  accent: string;
  accentMuted: string;
  tagClass: string;
}

/** 新建笔记项目时，先改这里，再往 src/content/notes 加 Markdown。 */
export const site = {
  name: '笔记',
  description: '纸色与金色的笔记站点。之后的笔记项目都沿用这一套页面。',
  author: '笔记作者',
  authorRole: '把读过的东西写成可以回看的页面',
  authorUrl: '',
  githubUrl: 'https://github.com/Devzvn',
  /** 形如 owner/name。填写后，首页显示 Star，笔记页出现「在 GitHub 编辑」。 */
  githubRepo: '',
  githubLabel: '仓库',
  eyebrow: '笔记模板',
  lead: '同一套页面，写下下一本笔记。',
  summary: '纸色底、金色分隔、清晰正文。\n目录、阅读页和深浅色都已经接好。',
  status: '模板就绪 · 直接写 Markdown',
  formats: '首页目录、正文排版、上一篇与下一篇',
  routeTitle: '从这里开始',
  routeHint: '改配置，写笔记，再发布。',
  routeFootLabel: '想换成自己的标题？',
  routeFootLink: '只改 src/site.ts',
  directoryTitle: '笔记目录',
  directoryHint: '按分组排列。新笔记放进 src/content/notes。',
  year: 2026,
  styleSourceName: 'Deep Agents 实战',
  styleSourceUrl: 'https://github.com/datawhalechina/deepagents-in-action',
};

export const sections: SectionMeta[] = [
  {
    title: '入门',
    num: 'I',
    subtitle: '认识这套模板，并在本地打开它',
    accent: '#1a1a2e',
    accentMuted: 'rgba(26,26,46,0.06)',
    tagClass: 'bg-ink text-white',
  },
  {
    title: '写作',
    num: 'II',
    subtitle: '用 Markdown 写笔记，页面样式会自动套上',
    accent: '#b8860b',
    accentMuted: 'rgba(184,134,11,0.06)',
    tagClass: 'bg-gold text-white',
  },
  {
    title: '发布',
    num: 'III',
    subtitle: '推到 GitHub 之后，用 Pages 把笔记公开',
    accent: '#2b6cb0',
    accentMuted: 'rgba(43,108,176,0.06)',
    tagClass: 'bg-accent text-white',
  },
];

export function sectionMeta(title: string): SectionMeta {
  return (
    sections.find((section) => section.title === title) ?? {
      title,
      num: '·',
      subtitle: '',
      accent: '#1a1a2e',
      accentMuted: 'rgba(26,26,46,0.06)',
      tagClass: 'bg-ink text-white',
    }
  );
}
