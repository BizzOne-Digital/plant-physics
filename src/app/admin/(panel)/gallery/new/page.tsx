import { AdminHeader } from "@/components/admin/AdminUi";
import { GalleryForm } from "@/components/admin/forms/GalleryForm";
import { requireAdminPage } from "@/lib/auth";

export const metadata = { title: "Add gallery image" };

export default async function Page() {
  await requireAdminPage();
  return (<><AdminHeader title="Add gallery image" /><GalleryForm /></>);
}
