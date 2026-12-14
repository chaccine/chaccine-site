import { defineConfig } from 'astro/config';

// 代码高亮主题：与站点「示波器」色板一致（CH1 黄 / CH2 青 / CH3 品红 / CH4 蓝）
const scopeTheme = {
  name: 'chac-scope',
  type: 'dark',
  colors: {
    'editor.background': '#121413',
    'editor.foreground': '#d9d6cf',
  },
  tokenColors: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#6c706b', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'storage.type', 'keyword.control'], settings: { foreground: '#ff5c93' } },
    { scope: ['string', 'string.quoted', 'markup.inline.raw'], settings: { foreground: '#3ddbc8' } },
    { scope: ['constant.numeric', 'constant.language', 'constant.character'], settings: { foreground: '#f5c518' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call'], settings: { foreground: '#7aa2ff' } },
    { scope: ['entity.name.type', 'entity.name.class', 'support.type', 'support.class'], settings: { foreground: '#f5c518' } },
    { scope: ['variable.parameter', 'variable.other.property', 'support.type.property-name', 'entity.other.attribute-name'], settings: { foreground: '#e9e3d4' } },
    { scope: ['entity.name.tag', 'meta.tag'], settings: { foreground: '#ff5c93' } },
    { scope: ['punctuation', 'meta.brace'], settings: { foreground: '#9a9d97' } },
    { scope: ['markup.heading'], settings: { foreground: '#f5c518', fontStyle: 'bold' } },
  ],
};

export default defineConfig({
  site: 'https://chaccine.dev',
  trailingSlash: 'ignore',
  markdown: {
    shikiConfig: {
      theme: scopeTheme,
      wrap: false,
    },
  },
});
