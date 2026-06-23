function extractVideoId(input) {
  if (!input || typeof input !== 'string') throw new Error('Input must be a non-empty string');

  // Already a bare video ID (11 chars: alphanumeric, hyphen, underscore)
  if (/^[a-zA-Z0-9_-]{11}$/.test(input)) return input;

  let url;
  try {
    url = new URL(input);
  } catch {
    throw new Error(`Invalid YouTube URL or video ID: ${input}`);
  }

  // youtu.be/VIDEO_ID
  if (url.hostname === 'youtu.be') {
    const id = url.pathname.slice(1).split('?')[0];
    if (/^[a-zA-Z0-9_-]{11}$/.test(id)) return id;
  }

  if (url.hostname === 'youtube.com' || url.hostname === 'www.youtube.com' || url.hostname === 'm.youtube.com') {
    // /watch?v=VIDEO_ID
    const v = url.searchParams.get('v');
    if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;

    // /embed/VIDEO_ID
    const embedMatch = url.pathname.match(/\/embed\/([a-zA-Z0-9_-]{11})/);
    if (embedMatch) return embedMatch[1];

    // /shorts/VIDEO_ID
    const shortsMatch = url.pathname.match(/\/shorts\/([a-zA-Z0-9_-]{11})/);
    if (shortsMatch) return shortsMatch[1];

    // /live/VIDEO_ID
    const liveMatch = url.pathname.match(/\/live\/([a-zA-Z0-9_-]{11})/);
    if (liveMatch) return liveMatch[1];
  }

  throw new Error(`Could not extract video ID from: ${input}`);
}

module.exports = { extractVideoId };
