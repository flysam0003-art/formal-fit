import { z } from "zod"
import { defineCollection, defineConfig, fields } from "v0-cms/config"

export default defineConfig({
  collections: {
    services: defineCollection({
      label: "الخدمات",
      body: false,
      titleField: "title",
      schema: z.object({
        title: z.string().min(2).max(140),
        description: fields.textarea().min(10).max(600),
        category: z.string().min(2).max(80),
        provider: z.string().min(2).max(100),
        priceLabel: z.string().min(2).max(100),
        rating: z.number().min(0).max(5).optional(),
        status: z.enum(["draft", "published"]),
      }),
    }),
  },
})
