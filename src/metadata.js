async function getMetadata(videoId) {
  const url = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`;

  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(10000) });

    if (res.status === 401 || res.status === 403) {
      // Private or age-restricted — video exists but metadata is inaccessible
      return { title: null, channel: null, channelUrl: null, thumbnail: null };
    }
    if (res.status === 404) {
      throw new Error(`Video not found: ${videoId}`);
    }
    if (!res.ok) {
      throw new Error(`oEmbed request failed with status ${res.status}`);
    }

    const data = await res.json();
    return {
      title: data.title || null,
      channel: data.author_name || null,
      channelUrl: data.author_url || null,
      thumbnail: data.thumbnail_url || null,
    };
  } catch (err) {
    if (err.message.startsWith('Video not found')) throw err;
    // Network errors, timeouts — return nulls rather than crashing
    return { title: null, channel: null, channelUrl: null, thumbnail: null };
  }
}

module.exports = { getMetadata };
