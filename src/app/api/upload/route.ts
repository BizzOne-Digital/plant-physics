import { randomBytes } from "node:crypto";
import { connectDB } from "@/lib/db";
import { getAdmin } from "@/lib/auth";
import { ALLOWED_MIME, MAX_UPLOAD_BYTES, sniffImage, UPLOAD_FOLDERS, type UploadFolder } from "@/lib/uploads";
import { StoredUpload } from "@/models/StoredUpload";

const err = (error: string, status = 400) => Response.json({ success: false, error }, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: Request) {
  if (!(await getAdmin())) return err("Unauthorized", 401);
  if (Number(req.headers.get("content-length") ?? 0) > MAX_UPLOAD_BYTES + 64 * 1024) return err("File is larger than 8MB.", 413);

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return err("Invalid upload.");
  }
  const file = form.get("file");
  const folder = String(form.get("folder") ?? "");
  if (!UPLOAD_FOLDERS.includes(folder as UploadFolder)) return err("Invalid folder.");
  if (!(file instanceof File) || file.size === 0) return err("Please choose an image.");
  if (file.size > MAX_UPLOAD_BYTES) return err("File is larger than 8MB.", 413);
  if (!ALLOWED_MIME[file.type]) return err("Only JPG, PNG, WebP, AVIF or GIF images are allowed.", 415);

  const data = Buffer.from(await file.arrayBuffer());
  const detected = sniffImage(data);
  if (!detected || !ALLOWED_MIME[detected]) return err("The file is not a valid image.", 415);

  const filename = `${Date.now().toString(36)}-${randomBytes(6).toString("hex")}.${ALLOWED_MIME[detected]}`;
  try {
    await connectDB();
    await StoredUpload.create({ folder, filename, mimeType: detected, size: data.length, data });
  } catch (e) {
    console.error("[upload]", (e as Error).message);
    return err("Upload failed. Please try again.", 500);
  }
  return Response.json({ success: true, url: `/api/uploads/${folder}/${filename}`, filename, size: data.length, folder }, { status: 201 });
}
