import { getCollection, type CollectionEntry } from 'astro:content';
import { locales, type Locale } from '../i18n';

export interface Project {
	slug: string;
	entry: CollectionEntry<'projects'>;
}

/** Projects of one language in home page order. Fails the build if a translation is missing. */
export async function getProjects(locale: Locale): Promise<Project[]> {
	const all = await getCollection('projects');
	const ids = new Set(all.map((entry) => entry.id));

	for (const id of ids) {
		const slug = id.split('/')[1];
		for (const other of locales) {
			if (!ids.has(`${other}/${slug}`)) {
				throw new Error(`Project "${slug}" is missing src/content/projects/${other}/${slug}.md`);
			}
		}
	}

	return all
		.filter((entry) => entry.id.startsWith(`${locale}/`))
		.map((entry) => ({ slug: entry.id.split('/')[1], entry }))
		.sort((a, b) => a.entry.data.order - b.entry.data.order);
}
