"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { packageSchema, slugify, toLines, type PackageFormValues } from "@/lib/admin-schemas";
import { savePackage } from "@/app/admin/actions";
import { Field, a11y } from "@/components/forms/Field";
import { Toggle } from "@/components/admin/AdminUi";
import { FormActions, Section } from "./FormBits";
import { useAdminSubmit } from "@/components/admin/useAdminSubmit";

export function PackageForm({ id, initial }: { id?: string; initial?: PackageFormValues }) {
  const { register, handleSubmit, setValue, getValues, setError, formState: { errors, isSubmitting, dirtyFields } } = useForm<PackageFormValues>({
    resolver: zodResolver(packageSchema),
    defaultValues: initial ?? { slug: "", name: "", price: 0, features: [], style: "silver", highlight: false, order: 0, isActive: true },
  });
  const submit = useAdminSubmit(setError);
  const e = (k: keyof PackageFormValues) => errors[k]?.message as string | undefined;
  return (
    <form onSubmit={handleSubmit((values) => submit(savePackage({ id, values }), { redirectTo: "/admin/packages" }))} noValidate className="space-y-6">
      <Section title="Package details">
        <Field id="name" label="Package name" required error={e("name")}>
          <input className="field" {...a11y("name", e("name"))} {...register("name", { onChange: (ev) => { if (!id && !dirtyFields.slug) setValue("slug", slugify(ev.target.value)); } })} />
        </Field>
        <Field id="slug" label="Slug" required error={e("slug")} hint="Used in /booking?package=slug">
          <input className="field font-mono text-sm" {...a11y("slug", e("slug"), true)} {...register("slug")} />
        </Field>
        <Field id="price" label="Price (USD)" required error={e("price")}>
          <input type="number" step="0.01" min="0" className="field" {...a11y("price", e("price"))} {...register("price")} />
        </Field>
        <Field id="style" label="Card style" required error={e("style")}>
          <select className="field" {...a11y("style", e("style"))} {...register("style")}>
            <option value="silver">Silver (light)</option>
            <option value="gold">Gold (yellow)</option>
            <option value="platinum">Platinum (black)</option>
          </select>
        </Field>
        <Field id="features" label="What's included (one per line)" className="sm:col-span-2" hint="Don't add durations, outcomes or inclusions the client hasn't confirmed.">
          <textarea rows={5} id="features" className="field" defaultValue={(getValues("features") ?? []).join("\n")} onChange={(ev) => setValue("features", toLines(ev.target.value), { shouldDirty: true })} />
        </Field>
        <Field id="order" label="Display order" error={e("order")}>
          <input type="number" min={0} className="field" {...a11y("order", e("order"))} {...register("order")} />
        </Field>
        <div className="flex flex-col justify-end gap-3 pb-1">
          <Toggle label="Show 'Most Popular' badge" {...register("highlight")} />
          <Toggle label="Visible on website" {...register("isActive")} />
        </div>
      </Section>
      <FormActions submitting={isSubmitting} cancelHref="/admin/packages" label={id ? "Save changes" : "Create package"} />
    </form>
  );
}
