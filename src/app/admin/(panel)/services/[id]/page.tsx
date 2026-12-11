import { notFound } from "next/navigation";
import { isValidObjectId } from "mongoose";
import { adminLoad } from "@/lib/admin-data";
import { AdminHeader } from "@/components/admin/AdminUi";
import { ServiceForm } from "@/components/admin/forms/ServiceForm";
import { ServiceItem } from "@/models/ServiceItem";

export const metadata = { title: "Edit service" };

export default async function Page({ params }: PageProps<"/admin/services/[id]">) {
  const { id } = await params;
  if (!isValidObjectId(id)) notFound();
  const s = await adminLoad(() => ServiceItem.findById(id).lean());
  if (!s) notFound();
  return (
    <>
      <AdminHeader title={`Edit: ${s.title}`} />
      <ServiceForm id={id} initial={{ slug: s.slug, title: s.title, short: s.short, description: s.description, highlights: s.highlights, image: s.image, imageAlt: s.imageAlt, order: s.order, isActive: s.isActive }} />
    </>
  );
}
