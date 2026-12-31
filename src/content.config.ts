import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { notesDir } from './lib/notesDir';

const notes = defineCollection({
	loader: glob({ base: notesDir, pattern: ['**/*.md', '!README.md'] }),
	schema: z.object({ draft: z.boolean().nullish() }),
});

export const collections = { notes };
