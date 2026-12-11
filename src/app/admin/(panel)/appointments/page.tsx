import Link from "next/link";
import { adminLoad } from "@/lib/admin-data";
import { AdminHeader, Table, fmtDate } from "@/components/admin/AdminUi";
import { StatusSelect } from "@/components/admin/StatusSelect";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteAppointment, setAppointmentStatus } from "@/app/admin/actions";
import { appointmentStatuses } from "@/lib/admin-schemas";
import { Appointment } from "@/models/Appointment";
import { formatMoney, cn } from "@/lib/utils";

export const metadata = { title: "Appointments" };

export default async function AppointmentsPage({ searchParams }: PageProps<"/admin/appointments">) {
  const sp = await searchParams;
  const status = appointmentStatuses.find((s) => s === sp.status);
  const items = await adminLoad(() => Appointment.find(status ? { status } : {}).sort({ createdAt: -1 }).limit(200).lean());
  return (
    <>
      <AdminHeader title="Appointments" description="Requests from the booking form. Contact the customer, then update the status." />
      <div className="mb-5 flex flex-wrap gap-2">
        {[undefined, ...appointmentStatuses].map((s) => (
          <Link key={s ?? "all"} href={s ? `/admin/appointments?status=${s}` : "/admin/appointments"} className={cn("rounded-full border px-4 py-1.5 text-sm font-semibold capitalize", status === s ? "border-ink bg-ink text-white" : "border-black/15 bg-white hover:border-ink")}>
            {s ?? "All"}
          </Link>
        ))}
      </div>
      <Table head={["Customer", "Service / package", "Preferred", "Notes", "Status", ""]} empty={!items.length}>
        {items.map((a) => {
          const id = String(a._id);
          return (
            <tr key={id} className="align-top">
              <td className="px-4 py-3">
                <p className="font-semibold">{a.customerName}</p>
                <a href={`mailto:${a.email}`} className="block text-xs text-brand-red hover:underline">{a.email}</a>
                <a href={`tel:${a.phone}`} className="block text-xs hover:underline">{a.phone}</a>
                <p className="mt-1 font-mono text-[11px] text-muted">{a.bookingReference} · {fmtDate(a.createdAt)}</p>
              </td>
              <td className="px-4 py-3 capitalize">{a.selectedService.replace(/-/g, " ")}<p className="text-xs text-muted">{a.selectedPackage} · {formatMoney(a.packagePrice)}</p></td>
              <td className="px-4 py-3 whitespace-nowrap">{a.preferredDate}<p className="text-xs text-muted">{a.preferredTime}{a.timezone ? ` (${a.timezone})` : ""}</p></td>
              <td className="max-w-56 px-4 py-3 text-xs text-muted">{a.schedulingNotes || "—"}</td>
              <td className="px-4 py-3"><StatusSelect id={id} value={a.status} options={appointmentStatuses} action={setAppointmentStatus} label={`Status for ${a.customerName}`} /></td>
              <td className="px-4 py-3 text-right"><DeleteButton action={deleteAppointment} id={id} label={`appointment ${a.bookingReference}`} /></td>
            </tr>
          );
        })}
      </Table>
    </>
  );
}
