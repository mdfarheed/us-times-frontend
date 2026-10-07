export const EMBED_PROVIDERS = {
  youtube: { label: 'YouTube', test: /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/, src: (m) => `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1`, ratio: '16/9' },
  vimeo: { label: 'Vimeo', test: /vimeo\.com\/(\d+)/, src: (m) => `https://player.vimeo.com/video/${m[1]}?autoplay=1`, ratio: '16/9' },
  twitter: { label: 'X (Twitter)', test: /(?:twitter|x)\.com\/\w+\/status\/(\d+)/, src: (m) => `https://platform.twitter.com/embed/Tweet.html?id=${m[1]}`, ratio: '4/5' },
  instagram: { label: 'Instagram', test: /instagram\.com\/(?:p|reel)\/([\w-]+)/, src: (m) => `https://www.instagram.com/p/${m[1]}/embed`, ratio: '4/5' },
  facebook: { label: 'Facebook', test: /facebook\.com\/.+/, src: (m) => `https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(m[0].startsWith('http') ? m[0] : `https://${m[0]}`)}`, ratio: '1/1' },
  linkedin: { label: 'LinkedIn', test: /linkedin\.com\/(?:feed\/update|embed\/feed\/update)\/(urn:li:(?:share|activity|ugcPost):\d+)/, src: (m) => `https://www.linkedin.com/embed/feed/update/${m[1]}`, ratio: '1/1' },
  maps: { label: 'Google Maps', test: /google\.com\/maps\/embed\?pb=[^"\s]+/, src: (m) => `https://www.${m[0].replace(/^https?:\/\/(www\.)?/, '')}`, ratio: '4/3' },
  spotify: { label: 'Spotify', test: /open\.spotify\.com\/(track|album|playlist|episode)\/(\w+)/, src: (m) => `https://open.spotify.com/embed/${m[1]}/${m[2]}`, ratio: '16/5' },
};

export const IFRAME_WHITELIST = ['www.youtube.com', 'www.youtube-nocookie.com', 'player.vimeo.com', 'platform.twitter.com', 'www.instagram.com', 'www.facebook.com', 'www.linkedin.com', 'www.google.com', 'open.spotify.com', 'codepen.io', 'w.soundcloud.com'];

// Returns { provider, src } or null if the URL is not on the allow-list.
export function parseEmbed(url = '') {
  const u = url.trim();
  for (const [key, p] of Object.entries(EMBED_PROVIDERS)) {
    const m = u.match(p.test);
    if (m) return { provider: key, src: p.src(m), url: u };
  }
  try {
    const host = new URL(u).hostname;
    if (IFRAME_WHITELIST.includes(host)) return { provider: 'iframe', src: u, url: u };
  } catch { /* invalid */ }
  return null;
}
