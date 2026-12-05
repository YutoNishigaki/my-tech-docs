<script setup lang="ts">
import { computed, ref } from "vue";
import { withBase } from "vitepress";

interface Article {
  url: string;
  title: string;
  description?: string;
  excerpt?: string;
  category: string;
  date: string;
  cover?: string;
  readingTime?: number;
}

const props = defineProps<{ articles: Article[] }>();
const activeCategory = ref("すべて");
const categories = computed(() => [
  "すべて",
  ...new Set(props.articles.map((article) => article.category)),
]);
const visibleArticles = computed(() =>
  activeCategory.value === "すべて"
    ? props.articles
    : props.articles.filter(
        (article) => article.category === activeCategory.value,
      ),
);

function formatDate(date: string) {
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
</script>

<template>
  <section class="article-list" aria-labelledby="latest-articles">
    <div class="article-list__heading">
      <div>
        <p class="eyebrow">LATEST ARTICLES</p>
        <h2 id="latest-articles">新しい技術ノート</h2>
      </div>
      <p>学んだことを、あとからすぐ使える情報へ。</p>
    </div>

    <div class="article-list__filters" aria-label="カテゴリで絞り込む">
      <button
        v-for="category in categories"
        :key="category"
        class="article-list__filter"
        :class="{ active: activeCategory === category }"
        type="button"
        :aria-pressed="activeCategory === category"
        @click="activeCategory = category"
      >
        {{ category }}
      </button>
    </div>

    <div class="article-grid">
      <a
        v-for="article in visibleArticles"
        :key="article.url"
        class="article-card"
        :href="withBase(article.url)"
      >
        <div class="article-card__visual">
          <img
            v-if="article.cover"
            :src="withBase(article.cover)"
            :alt="`${article.title}のイメージ`"
            loading="lazy"
          />
        </div>
        <div class="article-card__body">
          <div class="article-card__meta">
            <span>{{ article.category }}</span>
            <time :datetime="article.date">{{ formatDate(article.date) }}</time>
          </div>
          <h3>{{ article.title }}</h3>
          <p>{{ article.excerpt || article.description }}</p>
          <div class="article-card__footer">
            <span v-if="article.readingTime">{{ article.readingTime }}分で読める</span>
            <span class="article-card__arrow" aria-hidden="true">↗</span>
          </div>
        </div>
      </a>
    </div>
  </section>
</template>
