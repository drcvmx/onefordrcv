/**
 * Builds a public URL for a file stored in the project's file storage.
 * Note: the bucket must be marked as public for this to work.
 */
export function publicStorageUrl(bucket: string, path: string) {
  const base = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  if (!base) return "";
  const cleanPath = path.replace(/^\//, "");
  return `${base}/storage/v1/object/public/${bucket}/${cleanPath}`;
}
