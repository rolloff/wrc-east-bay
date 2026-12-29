import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const base = './src/content';

// These checks stop the build (and so the deploy) if a content file has a mistake in it.
export const collections = {
  pages: defineCollection({
    loader: glob({ base, pattern: '*.md' }),
  }),
  site: defineCollection({
    loader: glob({ base, pattern: 'site.yml' }),
    schema: z.strictObject({
      title: z.string(),
      description: z.string(),
      joinYear: z.string(),
      joinShortLink: z.url(),
      joinForm: z.url(),
      instagram: z.url(),
      strava: z.url(),
      nav: z.array(z.strictObject({ name: z.string(), link: z.string() })),
    }),
  }),
  schedule: defineCollection({
    loader: glob({ base, pattern: 'schedule.yml' }),
    schema: z.strictObject({
      intro: z.string(),
      weeklyRuns: z.array(
        z.strictObject({
          name: z.string(),
          location: z.string(),
          time: z.string(),
          pace: z.string().optional(),
          distance: z.string().optional(),
          note: z.string().optional(),
        }),
      ),
      monthlyRuns: z.string(),
    }),
  }),
};
