import { defineConfig } from "vitepress";
import { withMermaid } from "vitepress-plugin-mermaid";

// https://vitepress.dev/reference/site-config
export default withMermaid(
  defineConfig({
    base: "/my-tech-docs/",
    title: "Tech Notes",
    description: "調べた技術を、使える形でまとめる個人ナレッジベース",
    lang: "ja",
    appearance: false,
    srcExclude: ["drafts/**", "**/drafts/**"],
    lastUpdated: true,
    vite: {
      optimizeDeps: {
        include: ["fastdom", "mermaid"],
      },
    },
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
        { text: "記事一覧", link: "/" },
        { text: "AIDD", link: "/aidd/" },
        { text: "AWS", link: "/aws/" },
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
          items: [
            { text: "概要", link: "/aws/" },
            { text: "アカウントのDay 1対応", link: "/aws/day1" },
          ],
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
        {
          icon: "github",
          link: "https://github.com/YutoNishigaki/my-tech-docs",
        },
      ],
    },
  }),
);
