<script setup lang="ts">
import DefaultTheme from "vitepress/theme";
import { useData, withBase } from "vitepress";

const { frontmatter } = useData();

function formatDate(value: string | Date) {
  const date = typeof value === "string" ? value.slice(0, 10) : value.toISOString().slice(0, 10);
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
</script>

<template>
  <DefaultTheme.Layout>
    <template #doc-before>
      <div v-if="frontmatter.article" class="article-intro">
        <div class="article-intro__meta">
          <span class="article-intro__category">{{ frontmatter.category }}</span>
          <time :datetime="frontmatter.date">{{ formatDate(frontmatter.date) }}</time>
          <span v-if="frontmatter.readingTime">{{ frontmatter.readingTime }}分で読める</span>
        </div>
        <img
          v-if="frontmatter.cover"
          class="article-intro__cover"
          :src="withBase(frontmatter.cover)"
          :alt="`${frontmatter.title}のイメージ`"
        />
      </div>
    </template>
  </DefaultTheme.Layout>
</template>
