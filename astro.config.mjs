import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://vuckovich.net',
  // Addresses from the first version of the site.
  redirects: {
    '/projects': '/video-games/',
    '/projects/star-wars-insider': '/projects/star-wars-insider-61/',
  },
});
