export const name = 'Michelle Vuckovich';
export const jobTitle = 'Producer and editor';
export const linkedIn = 'https://www.linkedin.com/pub/michelle-vuckovich/1/34/8a7/';

/** The three sections of the site, and the project categories each one shows, in order. */
export const sections = {
  'video-games': { raven: 'game', categories: ['Console games', 'Mobile and web', 'Branded games'] },
  'audio-tours': { raven: 'audio', categories: ['Audio tours'] },
  'editorial-and-writing': { raven: 'writing', categories: ['Editorials and articles', 'Game books'] },
} as const;

export type SectionId = keyof typeof sections;
export type Raven = (typeof sections)[SectionId]['raven'];
export const sectionIds = Object.keys(sections) as SectionId[];
export const categories = sectionIds.flatMap((id) => [...sections[id].categories]);
/** The id in any kind of YouTube link: watch, youtu.be, embed, or shorts. */
export const youTubeId = (link: string) =>
  link.match(/^https:\/\/(?:(?:www\.|m\.)?youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})(?![\w-])/)?.[1];
export const sectionOf = (category: string) =>
  sectionIds.find((id) => (sections[id].categories as readonly string[]).includes(category))!;
