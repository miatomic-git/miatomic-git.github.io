import { getImage } from 'astro:assets';
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { sectionIds, youTubeId } from './site';

const year = (date?: string) => Number(date?.match(/\d{4}(?!.*\d{4})/)?.[0] ?? 0);

/** Every project, newest first. Undated projects go last. */
export async function allProjects() {
  return (await getCollection('projects')).sort(
    (a, b) => year(b.data.date) - year(a.data.date) || a.data.title.localeCompare(b.data.title),
  );
}

const videoFiles = import.meta.glob<string>('/content/videos/*.mp4', { query: '?url', import: 'default', eager: true });

async function largePicture(photo: ImageMetadata) {
  const width = Math.min(photo.width, 1600);
  const { src } = await getImage({ src: photo, width });
  return { src, width, height: Math.round((width * photo.height) / photo.width) };
}

/** Everything the viewer steps through for a project: its video, if it has one, then its pictures at full size. */
export async function screens({ id, data }: CollectionEntry<'projects'>) {
  const pictures = (await Promise.all(data.photos.map(largePicture))).map((picture) => ({ ...picture, video: false }));
  if (!data.video) return pictures;
  const youTube = youTubeId(data.video);
  if (youTube) return [{ src: `https://www.youtube.com/watch?v=${youTube}`, youTube, video: true }, ...pictures];
  const src = videoFiles[data.video.replace('..', '/content')];
  if (!src) throw new Error(`content/projects/${id}.md: there is no video at ${data.video}`);
  const still = thumbnails(data)[0];
  const poster = still && (await largePicture(still)).src;
  return [{ src, poster, video: true }, ...pictures];
}

/** The thumbnail for each of a project's screens, in the same order. A video without its own still borrows the first photo. */
export function thumbnails({ video, videoPicture, photos }: CollectionEntry<'projects'>['data']): (ImageMetadata | undefined)[] {
  return video ? [videoPicture ?? photos[0], ...photos] : photos;
}

/** The three sections, in menu order. */
export async function allSections() {
  return Promise.all(sectionIds.map(async (id) => ({ id, entry: (await getEntry('sections', id))! })));
}
