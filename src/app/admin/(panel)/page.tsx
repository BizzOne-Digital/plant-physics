import Link from "next/link";
import { CalendarCheck, Mail, Package, ShoppingBag, Users, ArrowRight } from "lucide-react";
import { adminLoad } from "@/lib/admin-data";
import { AdminHeader, Card, Table, fmtDate } from "@/components/admin/AdminUi";
import { formatMoney } from "@/lib/utils";
import { Product } from "@/models/Product";
import { Appointment } from "@/models/Appointment";
import { Order } from "@/models/Order";
import { ContactInquiry } from "@/models/ContactInquiry";
import { NewsletterSubscriber } from "@/models/NewsletterSubscriber";

export const metadata = { title: "Dashboard" };

function loadDashboard() {
  return adminLoad(async () => {
    const [products, pendingAppts, paidOrders, revenue, inquiries, subscribers, recent] = await Promise.all([
      Product.countDocuments({ isDemo: { $ne: true } }),
      Appointment.countDocuments({ status: "pending" }),
      Order.countDocuments({ paymentStatus: "paid" }),
      Order.aggregate<{ total: number }>([{ $match: { paymentStatus: "paid" } }, { $group: { _id: null, total: { $sum: "$total" } } }]),
      ContactInquiry.countDocuments({ createdAt: { $gt: new Date(Date.now() - 30 * 86400_000) } }),
      NewsletterSubscriber.countDocuments(),
      Appointment.find({}, "bookingReference customerName selectedPackage preferredDate preferredTime status createdAt").sort({ createdAt: -1 }).limit(6).lean(),
    ]);
    return { products, pendingAppts, paidOrders, revenue: revenue[0]?.total ?? 0, inquiries, subscribers, recent };
  });
}

export default async function DashboardPage() {
  const data = await loadDashboard();

  const stats = [
    { label: "Pending appointments", value: data.pendingAppts, href: "/admin/appointments", icon: CalendarCheck, alert: data.pendingAppts > 0 },
    { label: "Paid orders", value: data.paidOrders, sub: formatMoney(data.revenue), href: "/admin/orders", icon: ShoppingBag },
    { label: "Products", value: data.products, href: "/admin/products", icon: Package },
    { label: "Inquiries (30 days)", value: data.inquiries, href: "/admin/inquiries", icon: Mail },
    { label: "Subscribers", value: data.subscribers, href: "/admin/subscribers", icon: Users },
  ];

  return (
    <>
      <AdminHeader title="Dashboard" description="Overview of bookings, orders and content." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map(({ label, value, sub, href, icon: Icon, alert }) => (
          <Link key={label} href={href} className="group">
            <Card className={`h-full p-5 transition group-hover:border-gold ${alert ? "border-gold bg-gold/10" : ""}`}>
              <Icon className="size-5 text-gold-deep" aria-hidden />
              <p className="mt-3 font-display text-3xl font-extrabold">{value}</p>
              <p className="text-sm text-muted">{label}</p>
              {sub && <p className="mt-1 text-xs font-semibold">{sub} revenue</p>}
            </Card>
          </Link>
        ))}
      </div>
      <div className="mb-4 mt-10 flex items-center justify-between">
        <h2 className="font-display text-xl font-bold">Latest appointment requests</h2>
        <Link href="/admin/appointments" className="flex items-center gap-1 text-sm font-bold text-brand-red hover:underline">View all <ArrowRight className="size-4" aria-hidden /></Link>
      </div>
      <Table head={["Reference", "Customer", "Package", "Preferred", "Status", "Received"]} empty={!data.recent.length}>
        {data.recent.map((a) => (
          <tr key={String(a._id)}>
            <td className="px-4 py-3 font-mono text-xs">{a.bookingReference}</td>
            <td className="px-4 py-3 font-semibold">{a.customerName}</td>
            <td className="px-4 py-3 capitalize">{a.selectedPackage}</td>
            <td className="px-4 py-3">{a.preferredDate} · {a.preferredTime}</td>
            <td className="px-4 py-3 capitalize">{a.status}</td>
            <td className="px-4 py-3 text-muted">{fmtDate(a.createdAt)}</td>
          </tr>
        ))}
      </Table>
    </>
  );
}
