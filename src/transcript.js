const { YoutubeTranscript, YoutubeTranscriptDisabledError } = require('youtube-transcript');

function normalizeSegments(raw) {
  return raw.map(s => ({
    start: Math.round(s.offset / 1000),
    duration: Math.round(s.duration / 1000),
    text: s.text,
  }));
}

async function fetchTranscript(videoId, options = {}) {
  const customFetch = options.fetch;

  try {
    const fetchOptions = customFetch ? { fetch: customFetch } : undefined;
    const raw = await YoutubeTranscript.fetchTranscript(videoId, fetchOptions);

    if (!raw || raw.length === 0) {
      return { available: false, disabled: false, text: null, segments: [] };
    }

    const segments = normalizeSegments(raw);
    const text = segments.map(s => s.text).join(' ').replace(/\s+/g, ' ').trim();
    return { available: true, disabled: false, text, segments };
  } catch (err) {
    if (err instanceof YoutubeTranscriptDisabledError) {
      return { available: false, disabled: true, text: null, segments: [] };
    }
    throw err;
  }
}

module.exports = { fetchTranscript };
