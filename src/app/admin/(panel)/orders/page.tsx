import { adminLoad } from "@/lib/admin-data";
import { AdminHeader, Badge, Table, fmtDate } from "@/components/admin/AdminUi";
import { StatusSelect } from "@/components/admin/StatusSelect";
import { setOrderStatus } from "@/app/admin/actions";
import { orderStatuses } from "@/lib/admin-schemas";
import { Order } from "@/models/Order";
import { formatMoney } from "@/lib/utils";

export const metadata = { title: "Orders" };
const payTone = { paid: "good", unpaid: "warn", failed: "bad", expired: "neutral", refunded: "neutral" } as const;

export default async function OrdersPage() {
  const orders = await adminLoad(() => Order.find({}).sort({ createdAt: -1 }).limit(200).lean());
  return (
    <>
      <AdminHeader title="Orders" description="Payment status is set automatically by Stripe. Update the fulfilment status as you process orders." />
      <Table head={["Order", "Customer", "Items", "Total", "Payment", "Fulfilment"]} empty={!orders.length}>
        {orders.map((o) => {
          const id = String(o._id);
          const a = o.shippingAddress;
          return (
            <tr key={id} className="align-top">
              <td className="px-4 py-3"><p className="font-mono text-xs font-bold">{o.orderReference}</p><p className="text-xs text-muted">{fmtDate(o.createdAt)}</p></td>
              <td className="px-4 py-3">
                <p className="font-semibold">{o.customerDetails?.name}</p>
                <a href={`mailto:${o.customerDetails?.email}`} className="block text-xs text-brand-red hover:underline">{o.customerDetails?.email}</a>
                <p className="text-xs text-muted">{o.customerDetails?.phone}</p>
                <p className="mt-1 text-xs text-muted">{[a?.line1, a?.line2, a?.city, a?.state, a?.postalCode, a?.country].filter(Boolean).join(", ")}</p>
              </td>
              <td className="px-4 py-3 text-xs">{o.items.map((i, n) => <p key={n}>{i.quantity} × {i.name}</p>)}</td>
              <td className="px-4 py-3 font-semibold">{formatMoney(o.total, o.currency)}</td>
              <td className="px-4 py-3"><Badge tone={payTone[o.paymentStatus as keyof typeof payTone] ?? "neutral"}>{o.paymentStatus}</Badge></td>
              <td className="px-4 py-3"><StatusSelect id={id} value={o.orderStatus} options={orderStatuses} action={setOrderStatus} label={`Fulfilment for ${o.orderReference}`} /></td>
            </tr>
          );
        })}
      </Table>
    </>
  );
}
