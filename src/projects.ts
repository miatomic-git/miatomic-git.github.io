import { getCollection } from 'astro:content';

const year = (date?: string) => Number(date?.match(/\d{4}(?!.*\d{4})/)?.[0] ?? 0);

/** Every project, newest first. Undated projects go last. */
export async function allProjects() {
  return (await getCollection('projects')).sort(
    (a, b) => year(b.data.date) - year(a.data.date) || a.data.title.localeCompare(b.data.title),
  );
}
