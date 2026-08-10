// YouTube URL normalization + embed helpers.
// Convert any YouTube URL (watch, youtu.be, playlist, shorts, or bare ID)
// into a valid embed URL. Returns null if the URL can't be normalized.

export function getYouTubeEmbedUrl(input: string): string | null {
  if (!input) return null;
  const url = input.trim();

  // Already an embed URL — pass through.
  if (/youtube(-nocookie)?\.com\/embed\//.test(url)) return url;

  // youtu.be/VIDEO_ID
  const shortMatch = url.match(/youtu\.be\/([\w-]{11})/);
  if (shortMatch) return `https://www.youtube-nocookie.com/embed/${shortMatch[1]}?rel=0&modestbranding=1`;

  // youtube.com/watch?v=VIDEO_ID
  const watchMatch = url.match(/[?&]v=([\w-]{11})/);
  if (watchMatch) return `https://www.youtube-nocookie.com/embed/${watchMatch[1]}?rel=0&modestbranding=1`;

  // youtube.com/shorts/VIDEO_ID
  const shortsMatch = url.match(/youtube\.com\/shorts\/([\w-]{11})/);
  if (shortsMatch) return `https://www.youtube-nocookie.com/embed/${shortsMatch[1]}?rel=0&modestbranding=1`;

  // youtube.com/playlist?list=PLAYLIST_ID
  const listMatch = url.match(/[?&]list=([\w-]+)/);
  if (listMatch) return `https://www.youtube-nocookie.com/embed/videoseries?list=${listMatch[1]}`;

  // Bare 11-char video ID
  if (/^[\w-]{11}$/.test(url)) return `https://www.youtube-nocookie.com/embed/${url}?rel=0&modestbranding=1`;

  return null;
}

export function getYouTubeWatchUrl(input: string): string {
  if (!input) return '';
  const url = input.trim();
  if (/youtube\.com\/watch|youtu\.be\//.test(url)) return url;
  const idMatch = url.match(/embed\/([\w-]{11})/);
  if (idMatch) return `https://www.youtube.com/watch?v=${idMatch[1]}`;
  const listMatch = url.match(/[?&]list=([\w-]+)/);
  if (listMatch) return `https://www.youtube.com/playlist?list=${listMatch[1]}`;
  if (/^[\w-]{11}$/.test(url)) return `https://www.youtube.com/watch?v=${url}`;
  return url;
}
