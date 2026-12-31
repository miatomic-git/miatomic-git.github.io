/** One picture or video in a project, as listed by screens() in projects.ts. */
export type Screen = { src: string; video: boolean; width?: number; height?: number; poster?: string; youTube?: string };

/** A player for a project's video: YouTube's for a YouTube link, the browser's own for a file. */
export function videoPlayer({ src, poster, youTube }: Screen, title: string, autoplay = false) {
  if (youTube) {
    // YouTube loads only now, from its address that waits to set cookies.
    const frame = document.createElement('iframe');
    frame.title = `${title} video`;
    frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin'; // YouTube refuses to play without it.
    frame.src = `https://www.youtube-nocookie.com/embed/${youTube}?rel=0&playsinline=1${autoplay ? '&autoplay=1' : ''}`;
    return frame;
  }
  const video = document.createElement('video');
  video.controls = true;
  video.playsInline = true;
  video.preload = 'metadata';
  video.autoplay = autoplay;
  if (poster) video.poster = poster;
  video.setAttribute('aria-label', `${title} video`);
  video.src = src;
  return video;
}
