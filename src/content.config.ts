import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({
	label: z.string(),
	url: z.url({ protocol: /^https$/ }),
});

/**
 * One file per project and language: `src/content/projects/<locale>/<slug>.md`.
 * The Markdown body holds the free-form sections; everything with a fixed shape lives here.
 */
const projects = defineCollection({
	loader: glob({ pattern: '{en,es}/*.md', base: './src/content/projects' }),
	schema: ({ image }) =>
		z.strictObject({
			name: z.string(),
			/** Meta description of the project page. */
			description: z.string().min(50).max(200),
			/** One sentence under the project name. */
			tagline: z.string(),
			/** Position on the home page, lowest first. */
			order: z.number().int(),
			color: z.enum(['orange', 'blue', 'yellow']),
			/** Heading of the line on the home page. */
			lineTitle: z.string(),
			stations: z.array(z.object({ name: z.string(), detail: z.string() })).min(2).max(6),
			/** Adds a colored section for the project on the home page. */
			card: z
				.strictObject({
					summary: z.string(),
					image: image(),
					imageAlt: z.string(),
					link: link.optional(),
				})
				.optional(),
			decisions: z
				.array(z.strictObject({ title: z.string(), why: z.string() }))
				.min(3)
				.max(4)
				.optional(),
			limits: z.array(z.string()).default([]),
			screenshots: z
				.array(z.strictObject({ image: image(), alt: z.string(), caption: z.string() }))
				.default([]),
			links: z.array(link).default([]),
		}),
});

export const collections = { projects };
