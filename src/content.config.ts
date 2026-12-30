import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
		}),
});

const books = defineCollection({
	loader: glob({ base: './src/content/books', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		author: z.string(),
		status: z.enum(['reading', 'finished', 'to-read']).default('reading'),
		startedDate: z.coerce.date().optional(),
		finishedDate: z.coerce.date().optional(),
		rating: z.number().min(1).max(5).optional(),
		url: z.string().url().optional(),
		tags: z.array(z.string()).default([]),
		notes: z.string().optional(),
	}),
});

const papers = defineCollection({
	loader: glob({ base: './src/content/papers', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		authors: z.array(z.string()),
		venue: z.string().optional(),
		year: z.number().int().optional(),
		status: z.enum(['reading', 'finished', 'to-read']).default('reading'),
		readDate: z.coerce.date().optional(),
		url: z.string().url().optional(),
		tags: z.array(z.string()).default([]),
		notes: z.string().optional(),
	}),
});

export const collections = { blog, books, papers };
