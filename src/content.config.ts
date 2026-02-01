import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
	type: 'content',
	schema: ({ image }) => z.object({
		title: z.string(),
		description: z.string(),
		heroImage: image(),
		tags: z.array(z.string()),
		publishDate: z.date().optional(),
		githubLink: z.string().optional(),
	}),
});

export const collections = { projects };
