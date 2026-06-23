const { extractVideoId } = require('./src/parse-url');
const { fetchTranscript } = require('./src/transcript');
const { getMetadata } = require('./src/metadata');

/**
 * Fetch the transcript for a YouTube video.
 *
 * @param {string} input - Video ID or YouTube URL (watch, youtu.be, shorts, embed, live)
 * @param {object} [options]
 * @param {Function} [options.fetch] - Custom fetch implementation (e.g. for proxying)
 * @returns {Promise<TranscriptResult>}
 */
async function getTranscript(input, options = {}) {
  const videoId = extractVideoId(input);
  const transcript = await fetchTranscript(videoId, options);
  return { videoId, ...transcript };
}

/**
 * Fetch transcript + metadata (title, channel, thumbnail) for a YouTube video.
 * Metadata comes from YouTube's oEmbed endpoint — no API key required.
 *
 * @param {string} input - Video ID or YouTube URL
 * @param {object} [options]
 * @param {Function} [options.fetch] - Custom fetch for transcript requests
 * @returns {Promise<VideoInfoResult>}
 */
async function getVideoInfo(input, options = {}) {
  const videoId = extractVideoId(input);
  const [transcript, metadata] = await Promise.all([
    fetchTranscript(videoId, options),
    getMetadata(videoId),
  ]);
  return { videoId, ...metadata, transcript };
}

module.exports = { getTranscript, getVideoInfo };
