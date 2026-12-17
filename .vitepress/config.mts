import { defineConfig } from "vitepress";
import { withMermaid } from "vitepress-plugin-mermaid";
import { withPwa } from "@vite-pwa/vitepress";

// https://vitepress.dev/reference/site-config
export default withPwa(
  withMermaid(
    defineConfig({
    base: "/my-tech-docs/",
    title: "Tech Notes",
    description: "調べた技術を、使える形でまとめる個人ナレッジベース",
    lang: "ja",
    appearance: false,
    srcExclude: ["drafts/**", "**/drafts/**"],
    lastUpdated: true,
    head: [
      ["meta", { name: "theme-color", content: "#4865b2" }],
      ["meta", { name: "mobile-web-app-capable", content: "yes" }],
      ["meta", { name: "apple-mobile-web-app-capable", content: "yes" }],
      ["meta", { name: "apple-mobile-web-app-title", content: "Tech Notes" }],
      [
        "meta",
        { name: "apple-mobile-web-app-status-bar-style", content: "default" },
      ],
      [
        "link",
        { rel: "icon", type: "image/svg+xml", href: "/my-tech-docs/pwa-icon.svg" },
      ],
      ["link", { rel: "icon", href: "/my-tech-docs/favicon.ico", sizes: "48x48" }],
      [
        "link",
        {
          rel: "apple-touch-icon",
          sizes: "180x180",
          href: "/my-tech-docs/apple-touch-icon-180x180.png",
        },
      ],
    ],
    pwa: {
      registerType: "autoUpdate",
      injectRegister: "script-defer",
      includeAssets: ["pwa-icon.svg"],
      manifest: {
        id: "/my-tech-docs/",
        scope: "/my-tech-docs/",
        start_url: "/my-tech-docs/",
        name: "Tech Notes",
        short_name: "Tech Notes",
        description: "調べた技術を、使える形でまとめる個人ナレッジベース",
        lang: "ja",
        display: "standalone",
        theme_color: "#4865b2",
        background_color: "#f7f7f7",
        icons: [],
      },
      pwaAssets: {
        config: true,
        overrideManifestIcons: true,
        injectThemeColor: false,
        includeHtmlHeadLinks: false,
      },
      workbox: {
        globPatterns: ["**/*.{css,js,html,svg,png,ico,webmanifest}"],
        // mermaid等の大きな遅延チャンクはprecacheせず、利用時にruntime cacheへ入れる
        globIgnores: ["**/assets/chunks/**"],
        maximumFileSizeToCacheInBytes: 1024 * 1024,
        runtimeCaching: [
          {
            urlPattern: ({ request, sameOrigin }) =>
              sameOrigin && ["script", "style", "worker"].includes(request.destination),
            handler: "StaleWhileRevalidate",
            options: {
              cacheName: "tech-notes-assets",
              expiration: {
                maxEntries: 128,
                maxAgeSeconds: 60 * 60 * 24 * 30,
              },
            },
          },
        ],
      },
      experimental: {
        includeAllowlist: true,
      },
    },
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
        { text: "Frontend", link: "/frontend/" },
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
            {
              text: "デジタル庁ガイドブック第2章の実践整理",
              link: "/aidd/digital-agency-ai-guidebook-practice",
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
          text: "Frontend",
          items: [
            { text: "概要", link: "/frontend/" },
            {
              text: "TypeScript 7の変更点と移行チェック",
              link: "/frontend/typescript-7",
            },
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
  ),
);
