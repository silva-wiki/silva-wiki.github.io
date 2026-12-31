import path from 'node:path';
import { getCollection } from 'astro:content';
import { notesDir } from './notesDir';

export type Note = { id: string; title: string };

export type Folder = { name: string; folders: Folder[]; notes: Note[] };

export async function getNotes() {
	const entries = await getCollection('notes', ({ data }) => !data.draft);

	return entries
		.map((entry) => {
			const file = path.parse(path.relative(notesDir, entry.filePath!));
			return {
				id: entry.id,
				title: file.name,
				folders: file.dir.split(path.sep).filter(Boolean),
				entry,
			};
		})
		.sort((a, b) => a.title.localeCompare(b.title));
}

export async function getTree() {
	const root: Folder = { name: '', folders: [], notes: [] };

	for (const { id, title, folders } of await getNotes()) {
		let folder = root;
		for (const name of folders) {
			let next = folder.folders.find((f) => f.name === name);
			if (!next) {
				next = { name, folders: [], notes: [] };
				folder.folders.push(next);
				folder.folders.sort((a, b) => a.name.localeCompare(b.name));
			}
			folder = next;
		}
		folder.notes.push({ id, title });
	}

	return root;
}
