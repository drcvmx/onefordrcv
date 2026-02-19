/**
 * Resolves any image URL to a format that can be rendered in an <img> tag.
 *
 * Supported inputs:
 * - Google Drive share link:  https://drive.google.com/file/d/FILE_ID/view?...
 * - Google Drive open link:   https://drive.google.com/open?id=FILE_ID
 * - Google Drive export link: https://drive.google.com/uc?id=FILE_ID&export=...
 * - Already-proxied lh3 URL:  https://lh3.googleusercontent.com/d/FILE_ID
 * - Supabase storage URL:     passed through
 * - Any other URL:            passed through
 * - Empty / falsy:            returns empty string
 */
export function resolveImageUrl(url: string | null | undefined): string {
  if (!url) return "";

  const trimmed = url.trim();
  if (!trimmed) return "";

  // Already in lh3 proxy format — pass through
  if (trimmed.includes("lh3.googleusercontent.com")) {
    return trimmed;
  }

  // Google Drive share / view link: /file/d/FILE_ID/...
  const fileMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch) {
    return `https://lh3.googleusercontent.com/d/${fileMatch[1]}`;
  }

  // Google Drive open link: /open?id=FILE_ID
  const openMatch = trimmed.match(/drive\.google\.com\/open\?id=([a-zA-Z0-9_-]+)/);
  if (openMatch) {
    return `https://lh3.googleusercontent.com/d/${openMatch[1]}`;
  }

  // Google Drive export link: /uc?id=FILE_ID
  const ucMatch = trimmed.match(/drive\.google\.com\/uc\?.*id=([a-zA-Z0-9_-]+)/);
  if (ucMatch) {
    return `https://lh3.googleusercontent.com/d/${ucMatch[1]}`;
  }

  // Everything else (Supabase URLs, local assets, etc.) — pass through
  return trimmed;
}
