import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/posts" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      group: z.enum(["창업 이야기", "결정 노트", "만들면서 배운 것"]),
      tags: z.array(z.string()),
      cover: image(), // figures/figures.html에서 만든다
      excerpt: z.string(),
      before: z.string(), // 처음엔
      after: z.string(), // 지금은
    }),
});

export const collections = { posts };
