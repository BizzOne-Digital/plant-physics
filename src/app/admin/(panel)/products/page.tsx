import Image from "next/image";
import Link from "next/link";
import { Pencil } from "lucide-react";
import { adminLoad } from "@/lib/admin-data";
import { AdminHeader, Badge, Table } from "@/components/admin/AdminUi";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteProduct } from "@/app/admin/actions";
import { Product } from "@/models/Product";
import { categoryLabel } from "@/config/store";
import { formatMoney } from "@/lib/utils";
import { resolveImage } from "@/lib/images";

export const metadata = { title: "Products" };

export default async function ProductsAdminPage() {
  const products = await adminLoad(() => Product.find({}, "name slug category priceInMinorUnits currency stock images featured isActive isDemo comingSoon").sort({ createdAt: -1 }).lean());
  return (
    <>
      <AdminHeader title="Products" description="Add, edit and remove products in the online store." action={{ href: "/admin/products/new", label: "Add product" }} />
      <Table head={["Product", "Category", "Price", "Stock", "Status", ""]} empty={!products.length}>
        {products.map((p) => {
          const id = String(p._id);
          const img = resolveImage(p.images[0]);
          return (
            <tr key={id}>
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-mist"><Image src={img} alt="" fill sizes="48px" className="object-cover" unoptimized={img.startsWith("/api/")} /></div>
                  <div>
                    <Link href={`/admin/products/${id}`} className="font-semibold hover:text-brand-red">{p.name}</Link>
                    <p className="font-mono text-xs text-muted">/{p.slug}</p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">{categoryLabel(p.category)}</td>
              <td className="px-4 py-3 font-semibold">{formatMoney(p.priceInMinorUnits, p.currency)}</td>
              <td className="px-4 py-3">{p.stock <= 0 ? <Badge tone="bad">Out</Badge> : p.stock <= 5 ? <Badge tone="warn">{p.stock}</Badge> : p.stock}</td>
              <td className="space-x-1 px-4 py-3">
                {p.isActive ? <Badge tone="good">Live</Badge> : <Badge>Hidden</Badge>}
                {p.featured && <Badge tone="warn">Featured</Badge>}
                {p.comingSoon && <Badge tone="warn">Coming soon</Badge>}
                {p.isDemo && <Badge tone="bad">Demo</Badge>}
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-2">
                  <Link href={`/admin/products/${id}`} className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 px-3 py-1.5 text-xs font-bold hover:border-ink"><Pencil className="size-3.5" aria-hidden /> Edit</Link>
                  <DeleteButton action={deleteProduct} id={id} label={p.name} />
                </div>
              </td>
            </tr>
          );
        })}
      </Table>
    </>
  );
}
