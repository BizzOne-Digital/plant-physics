"use client";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { serviceSchema, slugify, toLines, type ServiceFormValues } from "@/lib/admin-schemas";
import { saveService } from "@/app/admin/actions";
import { Field, a11y } from "@/components/forms/Field";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { Toggle } from "@/components/admin/AdminUi";
import { FormActions, Section } from "./FormBits";
import { useAdminSubmit } from "@/components/admin/useAdminSubmit";

export function ServiceForm({ id, initial }: { id?: string; initial?: ServiceFormValues }) {
  const { register, handleSubmit, control, setValue, getValues, setError, formState: { errors, isSubmitting, dirtyFields } } = useForm<ServiceFormValues>({
    resolver: zodResolver(serviceSchema),
    defaultValues: initial ?? { slug: "", title: "", short: "", description: "", highlights: [], image: "", imageAlt: "", order: 0, isActive: true },
  });
  const submit = useAdminSubmit(setError);
  const e = (k: keyof ServiceFormValues) => errors[k]?.message as string | undefined;
  return (
    <form onSubmit={handleSubmit((values) => submit(saveService({ id, values }), { redirectTo: "/admin/services" }))} noValidate className="space-y-6">
      <Section title="Service details">
        <Field id="title" label="Title" required error={e("title")}>
          <input className="field" {...a11y("title", e("title"))} {...register("title", { onChange: (ev) => { if (!id && !dirtyFields.slug) setValue("slug", slugify(ev.target.value)); } })} />
        </Field>
        <Field id="slug" label="Slug" required error={e("slug")} hint="Used for /services#slug and booking links">
          <input className="field font-mono text-sm" {...a11y("slug", e("slug"), true)} {...register("slug")} />
        </Field>
        <Field id="short" label="Short summary (cards)" required error={e("short")} className="sm:col-span-2">
          <input className="field" {...a11y("short", e("short"))} {...register("short")} />
        </Field>
        <Field id="description" label="Full description" required error={e("description")} className="sm:col-span-2" hint="Wellness wording only, no medical claims.">
          <textarea rows={5} className="field" {...a11y("description", e("description"), true)} {...register("description")} />
        </Field>
        <Field id="highlights" label="Highlights (one per line)" className="sm:col-span-2">
          <textarea rows={3} id="highlights" className="field" defaultValue={(getValues("highlights") ?? []).join("\n")} onChange={(ev) => setValue("highlights", toLines(ev.target.value), { shouldDirty: true })} />
        </Field>
        <Field id="order" label="Display order" error={e("order")} hint="Lower numbers appear first">
          <input type="number" min={0} className="field" {...a11y("order", e("order"), true)} {...register("order")} />
        </Field>
        <div className="flex items-end pb-3"><Toggle label="Visible on website" {...register("isActive")} /></div>
      </Section>
      <Section title="Image">
        <Controller control={control} name="image" render={({ field }) => <ImageUpload folder="pages" label="Service image (1200×900)" value={field.value} onChange={field.onChange} error={e("image")} />} />
        <Field id="imageAlt" label="Image description (alt text)" required error={e("imageAlt")}>
          <textarea rows={3} className="field" {...a11y("imageAlt", e("imageAlt"))} {...register("imageAlt")} />
        </Field>
      </Section>
      <FormActions submitting={isSubmitting} cancelHref="/admin/services" label={id ? "Save changes" : "Create service"} />
    </form>
  );
}
