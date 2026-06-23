# get-yt-transcript

Fetch YouTube transcripts and video metadata without a YouTube API key.

- Accepts video IDs or any YouTube URL format (`watch`, `youtu.be`, `shorts`, `embed`, `live`)
- Returns clean text + timestamped segments
- Detects explicitly disabled captions vs. unavailable transcripts
- Optionally fetches title, channel name, and thumbnail via oEmbed (no API key required)
- TypeScript types included

## Install

```bash
npm install get-yt-transcript
```

Requires Node.js 18+.

## Usage

### Get transcript only

```js
const { getTranscript } = require('get-yt-transcript');

const result = await getTranscript('dQw4w9WgXcQ');
// or pass a full URL:
const result = await getTranscript('https://www.youtube.com/watch?v=dQw4w9WgXcQ');

console.log(result.text);       // full transcript as a string
console.log(result.segments);   // [{ start, duration, text }, ...]
console.log(result.available);  // true | false
console.log(result.disabled);   // true if channel owner disabled captions
```

### Get transcript + metadata in one call

```js
const { getVideoInfo } = require('get-yt-transcript');

const info = await getVideoInfo('dQw4w9WgXcQ');

console.log(info.title);              // "Rick Astley - Never Gonna Give You Up"
console.log(info.channel);            // "Rick Astley"
console.log(info.channelUrl);         // "https://www.youtube.com/@RickAstleyYT"
console.log(info.thumbnail);          // "https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg"
console.log(info.transcript.text);    // full transcript text
console.log(info.transcript.segments) // timestamped segments
```

### Accepted URL formats

```js
await getTranscript('dQw4w9WgXcQ')                                    // bare video ID
await getTranscript('https://www.youtube.com/watch?v=dQw4w9WgXcQ')    // standard watch URL
await getTranscript('https://youtu.be/dQw4w9WgXcQ')                   // short URL
await getTranscript('https://www.youtube.com/shorts/dQw4w9WgXcQ')     // Shorts
await getTranscript('https://www.youtube.com/embed/dQw4w9WgXcQ')      // embed URL
await getTranscript('https://www.youtube.com/live/dQw4w9WgXcQ')       // live stream URL
```

## API

### `getTranscript(input, options?)`

| Field | Type | Description |
|-------|------|-------------|
| `input` | `string` | Video ID or YouTube URL |
| `options.fetch` | `Function` | Custom fetch implementation (e.g. for proxying) |

Returns `Promise<TranscriptResult>`:

| Field | Type | Description |
|-------|------|-------------|
| `videoId` | `string` | Extracted video ID |
| `available` | `boolean` | Whether a transcript was found |
| `disabled` | `boolean` | `true` if the channel owner explicitly disabled captions |
| `text` | `string \| null` | Full transcript as a single string |
| `segments` | `Segment[]` | Array of `{ start, duration, text }` (times in seconds) |

### `getVideoInfo(input, options?)`

Same options as `getTranscript`. Returns `Promise<VideoInfoResult>`:

| Field | Type | Description |
|-------|------|-------------|
| `videoId` | `string` | Extracted video ID |
| `title` | `string \| null` | Video title |
| `channel` | `string \| null` | Channel name |
| `channelUrl` | `string \| null` | Channel URL |
| `thumbnail` | `string \| null` | Thumbnail URL |
| `transcript` | `TranscriptResult` | Same as `getTranscript` result (minus `videoId`) |

## Using a proxy

If YouTube blocks direct requests from your server, pass a custom `fetch`:

```js
const result = await getTranscript('dQw4w9WgXcQ', {
  fetch: (url, options) => {
    const proxyUrl = `https://api.scraperapi.com?api_key=YOUR_KEY&url=${encodeURIComponent(url)}`;
    return fetch(proxyUrl, options);
  }
});
```

## Want this managed for you?

If you need YouTube channel monitoring, webhook delivery, and AI-powered transcript summaries without managing infrastructure, check out **[VidProxy](https://vidproxy.pro)** — the hosted service built on top of this library.

## License

MIT
