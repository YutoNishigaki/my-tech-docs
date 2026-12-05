import { defineConfig } from "vitepress";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  base: "/my-tech-docs/",
  title: "My Tech Docs",
  description: "My Tech Docs",
  srcExclude: ["drafts/**", "**/drafts/**"],
  lastUpdated: true,
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    search: {
      provider: "local",
    },
    outline: {
      level: [2, 3],
      label: "目次",
    },
    docFooter: {
      prev: "前のページ",
      next: "次のページ",
    },
    lastUpdated: {
      text: "最終更新日",
    },
    nav: [
      { text: "Home", link: "/" },
      { text: "AIDD", link: "/aidd/" },
      { text: "AWS", link: "/aws/" },
      { text: "Examples", link: "/markdown-examples" },
    ],

    sidebar: [
      {
        text: "AIDD",
        items: [
          { text: "概要", link: "/aidd/" },
          {
            text: "エージェント・スキル設計ガイド",
            link: "/aidd/agents-and-skills",
          },
        ],
      },
      {
        text: "AWS",
        items: [{ text: "概要", link: "/aws/" }],
      },
      {
        text: "Examples",
        items: [
          { text: "Markdown Examples", link: "/markdown-examples" },
          { text: "Runtime API Examples", link: "/api-examples" },
        ],
      },
    ],

    socialLinks: [
      { icon: "github", link: "https://github.com/vuejs/vitepress" },
    ],
  },
});
