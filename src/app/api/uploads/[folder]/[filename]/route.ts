import { connectDB } from "@/lib/db";
import { UPLOAD_FOLDERS, type UploadFolder } from "@/lib/uploads";
import { StoredUpload } from "@/models/StoredUpload";

const SAFE_NAME = /^[A-Za-z0-9][A-Za-z0-9._-]{0,120}$/;

export async function GET(_req: Request, ctx: RouteContext<"/api/uploads/[folder]/[filename]">) {
  const { folder, filename } = await ctx.params;
  if (!UPLOAD_FOLDERS.includes(folder as UploadFolder) || !SAFE_NAME.test(filename) || filename.includes("..") || /[\\/]/.test(filename)) {
    return new Response("Not found", { status: 404 });
  }
  try {
    await connectDB();
    const doc = await StoredUpload.findOne({ folder, filename }, "mimeType data").lean();
    if (!doc) return new Response("Not found", { status: 404 });
    const raw = doc.data as unknown as Buffer | { buffer: ArrayBufferLike };
    const view = Buffer.isBuffer(raw) ? raw : Buffer.from(raw.buffer);
    const body = view.buffer.slice(view.byteOffset, view.byteOffset + view.byteLength) as ArrayBuffer;
    return new Response(body, {
      headers: {
        "Content-Type": doc.mimeType,
        "Content-Length": String(body.byteLength),
        // Filenames are unique and never reused, so responses are immutable.
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
        "Content-Security-Policy": "default-src 'none'",
        "Content-Disposition": `inline; filename="${filename}"`,
      },
    });
  } catch (e) {
    console.error("[uploads]", (e as Error).message);
    return new Response("Error", { status: 500 });
  }
}
