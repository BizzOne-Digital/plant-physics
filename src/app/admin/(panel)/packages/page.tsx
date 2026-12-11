import Link from "next/link";
import { Pencil } from "lucide-react";
import { adminLoad } from "@/lib/admin-data";
import { AdminHeader, Badge, Card, Table } from "@/components/admin/AdminUi";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deletePackage } from "@/app/admin/actions";
import { PackageItem } from "@/models/PackageItem";
import { formatMoney } from "@/lib/utils";

export const metadata = { title: "Packages" };

export default async function PackagesAdminPage() {
  const items = await adminLoad(() => PackageItem.find({}).sort({ order: 1, createdAt: 1 }).lean());
  return (
    <>
      <AdminHeader title="Packages" description="Wellness packages and prices shown on the website and booking form." action={{ href: "/admin/packages/new", label: "Add package" }} />
      {!items.length && <Card className="mb-6 border-gold bg-gold/10 p-5 text-sm">No packages in the database yet, so the website is showing the built-in defaults. Run <code className="font-mono">npm run seed</code> to import them for editing.</Card>}
      <Table head={["Package", "Price", "Style", "Order", "Status", ""]} empty={!items.length}>
        {items.map((p) => {
          const id = String(p._id);
          return (
            <tr key={id}>
              <td className="px-4 py-3"><Link href={`/admin/packages/${id}`} className="font-semibold hover:text-brand-red">{p.name}</Link><p className="text-xs text-muted">{p.features.length} features</p></td>
              <td className="px-4 py-3 font-semibold">{formatMoney(p.priceInMinorUnits)}</td>
              <td className="px-4 py-3 capitalize">{p.style}</td>
              <td className="px-4 py-3">{p.order}</td>
              <td className="space-x-1 px-4 py-3">{p.isActive ? <Badge tone="good">Live</Badge> : <Badge>Hidden</Badge>}{p.highlight && <Badge tone="warn">Popular</Badge>}</td>
              <td className="px-4 py-3"><div className="flex justify-end gap-2">
                <Link href={`/admin/packages/${id}`} className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 px-3 py-1.5 text-xs font-bold hover:border-ink"><Pencil className="size-3.5" aria-hidden /> Edit</Link>
                <DeleteButton action={deletePackage} id={id} label={p.name} />
              </div></td>
            </tr>
          );
        })}
      </Table>
    </>
  );
}
