"use client";
import Image from "next/image";
import { useId, useRef, useState } from "react";
import { ImagePlus, Loader2, RefreshCw, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { resolveImage } from "@/lib/images";

export type UploadFolder = "products" | "gallery" | "pages" | "misc";
const MAX = 8 * 1024 * 1024;
const TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"];

/**
 * Reusable admin image field. Uploads to POST /api/upload and reports the returned URL.
 * Old uploads are cleaned up server-side when the parent form is saved.
 */
export function ImageUpload({ value, onChange, folder, label, error, aspect = "aspect-[4/3]", className }: { value: string; onChange: (url: string) => void; folder: UploadFolder; label: string; error?: string; aspect?: string; className?: string }) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const upload = async (file: File) => {
    setMsg(null);
    if (!TYPES.includes(file.type)) return setMsg("Only JPG, PNG, WebP, AVIF or GIF images are allowed.");
    if (file.size > MAX) return setMsg("Image must be 8MB or smaller.");
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", folder);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.success) throw new Error(json?.error ?? "Upload failed.");
      onChange(json.url);
    } catch (e) {
      setMsg((e as Error).message);
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  };

  const shown = error ?? msg;
  return (
    <div className={className}>
      <p className="label" id={`${id}-label`}>{label}</p>
      <div
        className={cn("relative overflow-hidden rounded-xl border-2 border-dashed bg-mist transition", aspect, shown ? "border-brand-red" : "border-black/15 hover:border-gold-deep")}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const f = e.dataTransfer.files?.[0];
          if (f) upload(f);
        }}
      >
        {value ? (
          <Image src={resolveImage(value)} alt="" fill sizes="400px" className="object-cover" unoptimized={value.startsWith("/api/uploads/")} />
        ) : (
          <button type="button" onClick={() => input.current?.click()} className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted hover:text-ink" aria-labelledby={`${id}-label`}>
            <ImagePlus className="size-8" aria-hidden />
            <span className="text-sm font-semibold">Click or drop an image</span>
            <span className="text-xs">JPG, PNG, WebP · max 8MB</span>
          </button>
        )}
        {busy && (
          <div className="absolute inset-0 grid place-items-center bg-white/80" role="status">
            <Loader2 className="size-8 animate-spin text-gold-deep" aria-label="Uploading" />
          </div>
        )}
      </div>
      <input ref={input} type="file" accept={TYPES.join(",")} className="sr-only" aria-labelledby={`${id}-label`} tabIndex={-1} onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
      {value && (
        <div className="mt-2 flex gap-2">
          <button type="button" disabled={busy} onClick={() => input.current?.click()} className="inline-flex items-center gap-1.5 rounded-lg border border-black/15 px-3 py-1.5 text-xs font-bold hover:border-ink">
            <RefreshCw className="size-3.5" aria-hidden /> Replace
          </button>
          <button type="button" disabled={busy} onClick={() => onChange("")} className="inline-flex items-center gap-1.5 rounded-lg border border-black/15 px-3 py-1.5 text-xs font-bold text-brand-red hover:border-brand-red">
            <Trash2 className="size-3.5" aria-hidden /> Remove
          </button>
        </div>
      )}
      {shown && <p role="alert" className="mt-1.5 text-sm font-medium text-brand-red">{shown}</p>}
    </div>
  );
}

export function MultiImageUpload({ value, onChange, folder, label, max = 6, error }: { value: string[]; onChange: (urls: string[]) => void; folder: UploadFolder; label: string; max?: number; error?: string }) {
  const slots = value.length < max ? [...value, ""] : value;
  return (
    <div>
      <p className="label">{label} <span className="font-normal text-muted">({value.length}/{max}, first image is the main photo)</span></p>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {slots.map((url, i) => (
          <ImageUpload
            key={`${i}-${url}`}
            label={i === 0 ? "Main image" : `Image ${i + 1}`}
            folder={folder}
            value={url}
            aspect="aspect-square"
            onChange={(next) => {
              const copy = [...value];
              if (next) copy[i] = next;
              else copy.splice(i, 1);
              onChange(copy.filter(Boolean));
            }}
          />
        ))}
      </div>
      {error && <p role="alert" className="mt-1.5 text-sm font-medium text-brand-red">{error}</p>}
    </div>
  );
}
