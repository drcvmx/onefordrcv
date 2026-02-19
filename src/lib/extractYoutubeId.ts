/**
 * Extract a YouTube video ID from various URL formats or a raw ID string.
 *
 * Supported formats:
 *  - Plain ID:          "G55IO9IDhzg"
 *  - Short link:        "https://youtu.be/G55IO9IDhzg"
 *  - Watch URL:         "https://www.youtube.com/watch?v=G55IO9IDhzg&list=..."
 *  - Embed URL:         "https://www.youtube.com/embed/G55IO9IDhzg"
 *  - Shorts URL:        "https://www.youtube.com/shorts/G55IO9IDhzg"
 *  - Live URL:          "https://www.youtube.com/live/G55IO9IDhzg"
 *
 * Returns the 11-char video ID or the original string if no match is found.
 */
export function extractYoutubeId(input: string): string {
  if (!input) return input;
  const trimmed = input.trim();

  // Already a plain ID (11 alphanumeric / - / _ chars)
  if (/^[\w-]{11}$/.test(trimmed)) return trimmed;

  try {
    const url = new URL(trimmed);

    // youtu.be/ID
    if (url.hostname === "youtu.be") {
      return url.pathname.slice(1).split("/")[0] || trimmed;
    }

    // youtube.com/watch?v=ID
    const v = url.searchParams.get("v");
    if (v) return v;

    // youtube.com/embed/ID  |  /shorts/ID  |  /live/ID
    const match = url.pathname.match(/\/(embed|shorts|live)\/([\w-]+)/);
    if (match) return match[2];
  } catch {
    // not a valid URL — return as-is
  }

  return trimmed;
}
