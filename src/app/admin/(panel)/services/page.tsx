import Image from "next/image";
import Link from "next/link";
import { Pencil } from "lucide-react";
import { adminLoad } from "@/lib/admin-data";
import { AdminHeader, Badge, Card, Table } from "@/components/admin/AdminUi";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteService } from "@/app/admin/actions";
import { ServiceItem } from "@/models/ServiceItem";
import { resolveImage } from "@/lib/images";

export const metadata = { title: "Services" };

export default async function ServicesAdminPage() {
  const items = await adminLoad(() => ServiceItem.find({}, "slug title short image order isActive").sort({ order: 1, createdAt: 1 }).lean());
  return (
    <>
      <AdminHeader title="Services" description="Therapies shown on the homepage, Services page and booking form." action={{ href: "/admin/services/new", label: "Add service" }} />
      {!items.length && <Card className="mb-6 border-gold bg-gold/10 p-5 text-sm">No services in the database yet, so the website is showing the built-in defaults. Run <code className="font-mono">npm run seed</code> to import them for editing, or add a service.</Card>}
      <Table head={["Service", "Order", "Status", ""]} empty={!items.length}>
        {items.map((s) => {
          const id = String(s._id);
          const img = resolveImage(s.image);
          return (
            <tr key={id}>
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-mist"><Image src={img} alt="" fill sizes="64px" className="object-cover" unoptimized={img.startsWith("/api/")} /></div>
                  <div><Link href={`/admin/services/${id}`} className="font-semibold hover:text-brand-red">{s.title}</Link><p className="line-clamp-1 text-xs text-muted">{s.short}</p></div>
                </div>
              </td>
              <td className="px-4 py-3">{s.order}</td>
              <td className="px-4 py-3">{s.isActive ? <Badge tone="good">Live</Badge> : <Badge>Hidden</Badge>}</td>
              <td className="px-4 py-3"><div className="flex justify-end gap-2">
                <Link href={`/admin/services/${id}`} className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 px-3 py-1.5 text-xs font-bold hover:border-ink"><Pencil className="size-3.5" aria-hidden /> Edit</Link>
                <DeleteButton action={deleteService} id={id} label={s.title} />
              </div></td>
            </tr>
          );
        })}
      </Table>
    </>
  );
}
