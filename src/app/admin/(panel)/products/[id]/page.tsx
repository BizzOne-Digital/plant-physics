import { notFound } from "next/navigation";
import { isValidObjectId } from "mongoose";
import { adminLoad } from "@/lib/admin-data";
import { AdminHeader } from "@/components/admin/AdminUi";
import { ProductForm } from "@/components/admin/forms/ProductForm";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteProduct } from "@/app/admin/actions";
import { Product } from "@/models/Product";

export const metadata = { title: "Edit product" };

export default async function EditProductPage({ params }: PageProps<"/admin/products/[id]">) {
  const { id } = await params;
  if (!isValidObjectId(id)) notFound();
  const p = await adminLoad(() => Product.findById(id).lean());
  if (!p) notFound();
  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <AdminHeader title="Edit product" description={p.isDemo ? "Demo product: saving will convert it to a real, purchasable product." : undefined} />
        <DeleteButton action={deleteProduct} id={id} label={p.name} redirectTo="/admin/products" />
      </div>
      <ProductForm
        id={id}
        initial={{
          name: p.name,
          slug: p.slug,
          category: p.category,
          price: p.priceInMinorUnits / 100,
          stock: p.stock,
          description: p.description,
          ingredients: p.ingredients,
          directions: p.directions,
          safetyInformation: p.safetyInformation,
          images: p.images,
          featured: p.featured,
          isActive: p.isActive,
          comingSoon: Boolean(p.comingSoon),
        }}
      />
    </>
  );
}
