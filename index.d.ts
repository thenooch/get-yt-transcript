export interface Segment {
  /** Start time in seconds */
  start: number;
  /** Duration in seconds */
  duration: number;
  text: string;
}

export interface TranscriptResult {
  videoId: string;
  /** true if transcript was successfully fetched */
  available: boolean;
  /** true if the channel owner explicitly disabled captions */
  disabled: boolean;
  /** Full transcript text, or null if unavailable */
  text: string | null;
  segments: Segment[];
}

export interface VideoMetadata {
  /** Video title from YouTube oEmbed */
  title: string | null;
  /** Channel name */
  channel: string | null;
  /** Channel URL */
  channelUrl: string | null;
  /** Thumbnail URL */
  thumbnail: string | null;
}

export interface VideoInfoResult extends VideoMetadata {
  videoId: string;
  transcript: Omit<TranscriptResult, 'videoId'>;
}

export interface Options {
  /** Custom fetch implementation, e.g. for routing through a proxy */
  fetch?: typeof fetch;
}

/**
 * Fetch the transcript for a YouTube video.
 * Accepts a video ID or any YouTube URL format (watch, youtu.be, shorts, embed, live).
 */
export function getTranscript(input: string, options?: Options): Promise<TranscriptResult>;

/**
 * Fetch transcript + metadata (title, channel, thumbnail) in a single call.
 * Metadata uses YouTube's oEmbed endpoint — no API key required.
 */
export function getVideoInfo(input: string, options?: Options): Promise<VideoInfoResult>;
