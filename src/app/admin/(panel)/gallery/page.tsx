import Image from "next/image";
import Link from "next/link";
import { Pencil } from "lucide-react";
import { adminLoad } from "@/lib/admin-data";
import { AdminHeader, Badge, Card } from "@/components/admin/AdminUi";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteGalleryItem } from "@/app/admin/actions";
import { GalleryItem } from "@/models/GalleryItem";
import { resolveImage } from "@/lib/images";

export const metadata = { title: "Gallery" };

export default async function GalleryAdminPage() {
  const items = await adminLoad(() => GalleryItem.find({}).sort({ order: 1, createdAt: -1 }).lean());
  return (
    <>
      <AdminHeader title="Gallery" description="Images shown in the homepage gallery and the /gallery page. The section stays hidden until you add images." action={{ href: "/admin/gallery/new", label: "Add image" }} />
      {!items.length && <Card className="p-10 text-center text-muted">No gallery images yet.</Card>}
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((g) => {
          const id = String(g._id);
          const img = resolveImage(g.image);
          return (
            <li key={id}>
              <Card className="overflow-hidden">
                <div className="relative aspect-square bg-mist"><Image src={img} alt={g.alt} fill sizes="300px" className="object-cover" unoptimized={img.startsWith("/api/")} /></div>
                <div className="space-y-3 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-semibold">{g.title || g.alt}</p>
                    {g.isActive ? <Badge tone="good">Live</Badge> : <Badge>Hidden</Badge>}
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/admin/gallery/${id}`} className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 px-3 py-1.5 text-xs font-bold hover:border-ink"><Pencil className="size-3.5" aria-hidden /> Edit</Link>
                    <DeleteButton action={deleteGalleryItem} id={id} label="this image" />
                  </div>
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
    </>
  );
}
