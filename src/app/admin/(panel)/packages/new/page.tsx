import { AdminHeader } from "@/components/admin/AdminUi";
import { PackageForm } from "@/components/admin/forms/PackageForm";
import { requireAdminPage } from "@/lib/auth";

export const metadata = { title: "Add package" };

export default async function Page() {
  await requireAdminPage();
  return (<><AdminHeader title="Add package" /><PackageForm /></>);
}
