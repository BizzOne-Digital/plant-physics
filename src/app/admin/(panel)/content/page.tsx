import { adminLoad } from "@/lib/admin-data";
import { AdminHeader } from "@/components/admin/AdminUi";
import { ContentForm } from "@/components/admin/forms/ContentForm";
import { SiteSettings } from "@/models/SiteSettings";
import { mergeContent } from "@/config/content-defaults";

export const metadata = { title: "Page content" };

export default async function ContentPage() {
  const doc = await adminLoad(() => SiteSettings.findOne({ key: "main" }, "content").lean());
  return (
    <>
      <AdminHeader title="Page content" description="Edit homepage text, images and business hours. Changes go live immediately after saving." />
      <ContentForm initial={mergeContent(doc?.content as never)} />
    </>
  );
}
