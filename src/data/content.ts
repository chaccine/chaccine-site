// 读取 src/content/ 下的 Markdown（frontmatter + 正文组件）
// 新增项目/文章：在对应目录加一个 .md 文件即可，文件名即 URL slug。

type MdModule = {
  frontmatter: Record<string, any>;
  Content: any;
  getHeadings: () => {depth:number; slug:string; text:string}[];
  file: string;
};

function slugOf(file: string) {
  return file.split('/').pop()!.replace(/\.md$/, '');
}

const projectModules = import.meta.glob<MdModule>('../content/projects/*.md', { eager: true });
const blogModules = import.meta.glob<MdModule>('../content/blog/*.md', { eager: true });

export const projects = Object.values(projectModules)
  .map((m) => ({ slug: slugOf(m.file), ...m.frontmatter, Content: m.Content, headings:m.getHeadings() }))
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

export const posts = Object.values(blogModules)
  .map((m) => ({
    slug: slugOf(m.file), ...m.frontmatter, Content: m.Content, headings:m.getHeadings(),
    date: new Date(m.frontmatter.date).toISOString().slice(0, 10),
  }))
  .sort((a, b) => b.date.localeCompare(a.date));
