import { adminLoad } from "@/lib/admin-data";
import { AdminHeader, Table, fmtDate } from "@/components/admin/AdminUi";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteSubscriber } from "@/app/admin/actions";
import { NewsletterSubscriber } from "@/models/NewsletterSubscriber";

export const metadata = { title: "Subscribers" };

export default async function SubscribersPage() {
  const items = await adminLoad(() => NewsletterSubscriber.find({}).sort({ createdAt: -1 }).limit(1000).lean());
  return (
    <>
      <AdminHeader title="Newsletter subscribers" description={`${items.length} subscriber${items.length === 1 ? "" : "s"}. Remove anyone who asks to unsubscribe.`} />
      <Table head={["Email", "Consent given", ""]} empty={!items.length}>
        {items.map((s) => {
          const id = String(s._id);
          return (
            <tr key={id}>
              <td className="px-4 py-3 font-semibold">{s.email}</td>
              <td className="px-4 py-3 text-muted">{fmtDate(s.consentAt)}</td>
              <td className="px-4 py-3 text-right"><DeleteButton action={deleteSubscriber} id={id} label={s.email} /></td>
            </tr>
          );
        })}
      </Table>
    </>
  );
}
