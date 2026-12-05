import DefaultTheme from "vitepress/theme";
import type { Theme } from "vitepress";
import ArticlePage from "./ArticlePage.vue";
import "./custom.css";

export default {
  extends: DefaultTheme,
  Layout: ArticlePage,
} satisfies Theme;
