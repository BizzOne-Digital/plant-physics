import { adminLoad } from "@/lib/admin-data";
import { AdminHeader, Card, fmtDate } from "@/components/admin/AdminUi";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteInquiry } from "@/app/admin/actions";
import { ContactInquiry } from "@/models/ContactInquiry";

export const metadata = { title: "Inquiries" };

export default async function InquiriesPage() {
  const items = await adminLoad(() => ContactInquiry.find({}, "-fingerprint").sort({ createdAt: -1 }).limit(200).lean());
  return (
    <>
      <AdminHeader title="Contact inquiries" description="Messages from the contact form." />
      {!items.length && <Card className="p-10 text-center text-muted">No inquiries yet.</Card>}
      <ul className="space-y-4">
        {items.map((m) => {
          const id = String(m._id);
          return (
            <li key={id}>
              <Card className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-lg font-bold">{m.subject}</p>
                    <p className="text-sm">{m.name} · <a href={`mailto:${m.email}?subject=${encodeURIComponent("Re: " + m.subject)}`} className="text-brand-red hover:underline">{m.email}</a>{m.phone && <> · <a href={`tel:${m.phone}`} className="hover:underline">{m.phone}</a></>}</p>
                    <p className="text-xs text-muted">{fmtDate(m.createdAt)}</p>
                  </div>
                  <DeleteButton action={deleteInquiry} id={id} label="this inquiry" />
                </div>
                <p className="mt-4 whitespace-pre-line text-sm text-ink/80">{m.message}</p>
              </Card>
            </li>
          );
        })}
      </ul>
    </>
  );
}
