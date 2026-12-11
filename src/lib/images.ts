export const PLACEHOLDER_IMAGE = "/images/products/product-placeholder.webp";

/**
 * Accepts bundled assets (/images/...), DB uploads (/api/uploads/...) and absolute https URLs.
 * Anything else (e.g. legacy /uploads/... disk paths that no longer exist) falls back to a placeholder.
 */
export function resolveImage(url: string | null | undefined, fallback = PLACEHOLDER_IMAGE) {
  if (!url) return fallback;
  if (url.startsWith("/images/") || url.startsWith("/api/uploads/") || url.startsWith("https://")) return url;
  return fallback;
}
