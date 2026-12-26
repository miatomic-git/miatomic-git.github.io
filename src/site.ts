export const name = 'Michelle Vuckovich';
export const jobTitle = 'Producer and editor';
export const linkedIn = 'https://www.linkedin.com/pub/michelle-vuckovich/1/34/8a7/';
export const blog = 'https://miatomic.blogspot.com/';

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
export const sectionOf = (category: string) =>
  sectionIds.find((id) => (sections[id].categories as readonly string[]).includes(category))!;
