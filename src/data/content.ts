// 读取 src/content/ 下的 Markdown（frontmatter + 正文组件）
// 新增项目 / 文章：在对应目录加一个 .md 文件即可，文件名即 URL slug。

type MdModule = {
  frontmatter: Record<string, any>;
  Content: any;
  file: string;
  rawContent: () => string;
  getHeadings: () => { depth: number; slug: string; text: string }[];
};

function slugOf(file: string) {
  return file.split('/').pop()!.replace(/\.md$/, '');
}

/** YAML 会把 2026-12-14 解析成 Date，这里统一转成 YYYY-MM-DD 字符串 */
export function toDateString(d: unknown): string {
  if (!d) return '';
  if (d instanceof Date) return d.toISOString().slice(0, 10);
  return String(d).slice(0, 10);
}

/** 中文阅读时长：约 400 字/分钟，英文单词约 200 词/分钟 */
function readingMinutes(raw: string) {
  const text = raw.replace(/```[\s\S]*?```/g, '').replace(/[#>*_`\[\]()!-]/g, ' ');
  const cjk = (text.match(/[\u4e00-\u9fff]/g) || []).length;
  const words = (text.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9]+/g) || []).length;
  return Math.max(1, Math.round(cjk / 400 + words / 200));
}

/** 项目状态 → 信号状态：done 已完成 / live 进行中 / run 持续运行 / idle 其他 */
export type StatusKind = 'done' | 'live' | 'run' | 'idle';
export function statusKind(s = ''): StatusKind {
  if (/已交付|已完成|跑通/.test(s)) return 'done';
  if (/进行|迭代|验证/.test(s)) return 'live';
  if (/持续|运行|更新/.test(s)) return 'run';
  return 'idle';
}

export type Project = {
  slug: string;
  title: string;
  summary: string;
  status: string;
  order: number;
  category: string;
  period?: string;
  role?: string;
  ai?: string;
  cover?: string;
  tags: string[];
  links?: { label: string; href: string }[];
  Content: any;
};

export type Post = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  tags: string[];
  minutes: number;
  headings: { depth: number; slug: string; text: string }[];
  Content: any;
};

const projectModules = import.meta.glob<MdModule>('../content/projects/*.md', { eager: true });
const blogModules = import.meta.glob<MdModule>('../content/blog/*.md', { eager: true });

export const projects: Project[] = Object.values(projectModules)
  .map((m) => ({
    slug: slugOf(m.file),
    tags: [],
    category: 'systems',
    order: 99,
    ...m.frontmatter,
    Content: m.Content,
  }) as Project)
  .filter((p: any) => !p.draft)
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

export const posts: Post[] = Object.values(blogModules)
  .filter((m) => !m.frontmatter.draft)
  .map((m) => ({
    slug: slugOf(m.file),
    tags: [],
    ...m.frontmatter,
    date: toDateString(m.frontmatter.date),
    minutes: readingMinutes(m.rawContent()),
    headings: m.getHeadings(),
    Content: m.Content,
  }) as Post)
  .sort((a, b) => b.date.localeCompare(a.date));

export const allTags = [...new Set(posts.flatMap((p) => p.tags))].sort();

export const pad = (n: number) => String(n).padStart(2, '0');

/** 循环导航：上一个 / 下一个 */
export function neighbors<T>(list: T[], index: number) {
  const n = list.length;
  return { prev: list[(index - 1 + n) % n], next: list[(index + 1) % n] };
}
