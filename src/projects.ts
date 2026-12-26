import { getCollection, getEntry } from 'astro:content';
import { sectionIds } from './site';

const year = (date?: string) => Number(date?.match(/\d{4}(?!.*\d{4})/)?.[0] ?? 0);

/** Every project, newest first. Undated projects go last. */
export async function allProjects() {
  return (await getCollection('projects')).sort(
    (a, b) => year(b.data.date) - year(a.data.date) || a.data.title.localeCompare(b.data.title),
  );
}

/** The three sections, in menu order. */
export async function allSections() {
  return Promise.all(sectionIds.map(async (id) => ({ id, entry: (await getEntry('sections', id))! })));
}
