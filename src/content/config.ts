import { defineCollection, reference, z } from 'astro:content';

const catalogItemSchema = ({ image }: { image: () => z.ZodTypeAny }) =>
  z.object({
    title: z.string().min(1, 'Title is required'),
    tagline: z.string().max(120, 'Tagline must be under 120 characters'),
    genre: z.string(),
    status: z.enum(['Live', 'Building', 'Early Access']),
    coverImage: image(),
    coverAlt: z.string(),
    featuredOrder: z.number().default(99),
    storeLinks: z
      .array(
        z.object({
          platform: z.enum([
            'google-play',
            'app-store',
            'steam',
            'itch',
            'microsoft-store',
            'web',
            'reddit'
          ]),
          label: z.string(),
          url: z.string().optional(),
          primary: z.boolean().default(false)
        })
      )
      .default([])
  });

const gamesCollection = defineCollection({
  type: 'data',
  schema: catalogItemSchema
});

const appsCollection = defineCollection({
  type: 'data',
  schema: catalogItemSchema
});

const devlogsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    game: reference('games'),
    title: z.string().min(1, 'Title is required'),
    date: z.coerce.date(),
    summary: z.string().max(180).optional()
  })
});

export const collections = {
  games: gamesCollection,
  apps: appsCollection,
  devlogs: devlogsCollection
};
