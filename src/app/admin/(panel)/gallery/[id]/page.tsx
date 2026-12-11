import { notFound } from "next/navigation";
import { isValidObjectId } from "mongoose";
import { adminLoad } from "@/lib/admin-data";
import { AdminHeader } from "@/components/admin/AdminUi";
import { GalleryForm } from "@/components/admin/forms/GalleryForm";
import { GalleryItem } from "@/models/GalleryItem";

export const metadata = { title: "Edit gallery image" };

export default async function Page({ params }: PageProps<"/admin/gallery/[id]">) {
  const { id } = await params;
  if (!isValidObjectId(id)) notFound();
  const g = await adminLoad(() => GalleryItem.findById(id).lean());
  if (!g) notFound();
  return (
    <>
      <AdminHeader title="Edit gallery image" />
      <GalleryForm id={id} initial={{ title: g.title, caption: g.caption, image: g.image, alt: g.alt, order: g.order, isActive: g.isActive }} />
    </>
  );
}
