---
layout: home

hero:
  name: "Tech Notes"
  text: "調べたことを、使える知識へ。"
  tagline: AI駆動開発やクラウドの学びを、要点・図解・実践例とともに整理する技術ノート
  image:
    src: /images/home-hero.svg
    alt: 知識をつなぐ技術ノートのイメージ
  actions:
    - theme: brand
      text: 最新の記事を読む
      link: "#latest-articles"
    - theme: alt
      text: AWSの記事を見る
      link: /aws/
---

<script setup>
import ArticleGrid from "./.vitepress/theme/ArticleGrid.vue";
import { data as articles } from "./.vitepress/theme/articles.data.mjs";
</script>

<ArticleGrid :articles="articles" />

