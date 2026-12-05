import { createContentLoader } from "vitepress";

function toIsoDate(value) {
  if (typeof value === "string") {
    return value.slice(0, 10);
  }

  return value.toISOString().slice(0, 10);
}

export default createContentLoader("**/*.md", {
  excerpt: false,
  transform(rawData) {
    return rawData
      .filter(({ frontmatter }) => frontmatter.article === true)
      .map(({ url, frontmatter }) => ({
        url,
        title: frontmatter.title,
        description: frontmatter.description,
        excerpt: frontmatter.excerpt,
        category: frontmatter.category,
        date: toIsoDate(frontmatter.date),
        cover: frontmatter.cover,
        readingTime: frontmatter.readingTime,
      }))
      .sort((a, b) => {
        const byDate = new Date(b.date).getTime() - new Date(a.date).getTime();
        return byDate || b.title.localeCompare(a.title, "ja");
      });
  },
});
