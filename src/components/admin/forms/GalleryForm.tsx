"use client";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { gallerySchema, type GalleryFormValues } from "@/lib/admin-schemas";
import { saveGalleryItem } from "@/app/admin/actions";
import { Field, a11y } from "@/components/forms/Field";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { Toggle } from "@/components/admin/AdminUi";
import { FormActions, Section } from "./FormBits";
import { useAdminSubmit } from "@/components/admin/useAdminSubmit";

export function GalleryForm({ id, initial }: { id?: string; initial?: GalleryFormValues }) {
  const { register, handleSubmit, control, setError, formState: { errors, isSubmitting } } = useForm<GalleryFormValues>({
    resolver: zodResolver(gallerySchema),
    defaultValues: initial ?? { title: "", caption: "", image: "", alt: "", order: 0, isActive: true },
  });
  const submit = useAdminSubmit(setError);
  const e = (k: keyof GalleryFormValues) => errors[k]?.message as string | undefined;
  return (
    <form onSubmit={handleSubmit((values) => submit(saveGalleryItem({ id, values }), { redirectTo: "/admin/gallery" }))} noValidate className="space-y-6">
      <Section title="Gallery image">
        <Controller control={control} name="image" render={({ field }) => <ImageUpload folder="gallery" label="Image" aspect="aspect-square" value={field.value} onChange={field.onChange} error={e("image")} />} />
        <div className="space-y-5">
          <Field id="alt" label="Image description (alt text)" required error={e("alt")}>
            <textarea rows={2} className="field" {...a11y("alt", e("alt"))} {...register("alt")} />
          </Field>
          <Field id="title" label="Title (optional)" error={e("title")}>
            <input className="field" {...a11y("title", e("title"))} {...register("title")} />
          </Field>
          <Field id="caption" label="Caption (optional)" error={e("caption")}>
            <input className="field" {...a11y("caption", e("caption"))} {...register("caption")} />
          </Field>
          <Field id="order" label="Display order" error={e("order")}>
            <input type="number" min={0} className="field" {...a11y("order", e("order"))} {...register("order")} />
          </Field>
          <Toggle label="Visible on website" {...register("isActive")} />
        </div>
      </Section>
      <FormActions submitting={isSubmitting} cancelHref="/admin/gallery" label={id ? "Save changes" : "Add to gallery"} />
    </form>
  );
}
