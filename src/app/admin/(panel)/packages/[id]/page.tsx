import { notFound } from "next/navigation";
import { isValidObjectId } from "mongoose";
import { adminLoad } from "@/lib/admin-data";
import { AdminHeader } from "@/components/admin/AdminUi";
import { PackageForm } from "@/components/admin/forms/PackageForm";
import { PackageItem } from "@/models/PackageItem";

export const metadata = { title: "Edit package" };

export default async function Page({ params }: PageProps<"/admin/packages/[id]">) {
  const { id } = await params;
  if (!isValidObjectId(id)) notFound();
  const p = await adminLoad(() => PackageItem.findById(id).lean());
  if (!p) notFound();
  return (
    <>
      <AdminHeader title={`Edit: ${p.name}`} />
      <PackageForm id={id} initial={{ slug: p.slug, name: p.name, price: p.priceInMinorUnits / 100, features: p.features, style: p.style as "silver" | "gold" | "platinum", highlight: p.highlight, order: p.order, isActive: p.isActive }} />
    </>
  );
}
