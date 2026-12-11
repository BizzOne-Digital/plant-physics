import "server-only";
import { connectDB } from "./db";
import { StoredUpload } from "@/models/StoredUpload";

export const UPLOAD_FOLDERS = ["products", "gallery", "pages", "misc"] as const;
export type UploadFolder = (typeof UPLOAD_FOLDERS)[number];
export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
export const ALLOWED_MIME: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
};

const UPLOAD_URL = /^\/api\/uploads\/(products|gallery|pages|misc)\/([A-Za-z0-9._-]+)$/;

export function parseUploadUrl(url: string | null | undefined) {
  const m = url?.match(UPLOAD_URL);
  return m ? { folder: m[1], filename: m[2] } : null;
}

/** Verifies magic bytes so a renamed non-image can't be stored as an image. */
export function sniffImage(buf: Buffer): string | null {
  if (buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") return "image/webp";
  if (buf.toString("ascii", 0, 3) === "GIF") return "image/gif";
  if (buf.toString("ascii", 4, 12).startsWith("ftypavi")) return "image/avif";
  return null;
}

/**
 * Deletes stored uploads that were referenced before a save but not after (image replaced/removed).
 * Bundled /images/... paths and external URLs are ignored.
 */
export async function releaseUploads(before: (string | null | undefined)[], after: (string | null | undefined)[]) {
  const keep = new Set(after.filter(Boolean));
  const gone = before.filter((u): u is string => !!u && !keep.has(u)).map(parseUploadUrl).filter((x) => x !== null);
  if (!gone.length) return;
  await connectDB();
  await StoredUpload.deleteMany({ $or: gone.map((g) => ({ folder: g.folder, filename: g.filename })) });
}
