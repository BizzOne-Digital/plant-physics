import { AdminHeader } from "@/components/admin/AdminUi";
import { ProductForm } from "@/components/admin/forms/ProductForm";
import { requireAdminPage } from "@/lib/auth";

export const metadata = { title: "Add product" };

export default async function NewProductPage() {
  await requireAdminPage();
  return (
    <>
      <AdminHeader title="Add product" />
      <ProductForm />
    </>
  );
}
