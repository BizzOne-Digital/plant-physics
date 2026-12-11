import { AdminHeader } from "@/components/admin/AdminUi";
import { ServiceForm } from "@/components/admin/forms/ServiceForm";
import { requireAdminPage } from "@/lib/auth";

export const metadata = { title: "Add service" };

export default async function Page() {
  await requireAdminPage();
  return (<><AdminHeader title="Add service" /><ServiceForm /></>);
}
