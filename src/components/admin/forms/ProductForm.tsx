"use client";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { productSchema, slugify, toLines, type ProductFormValues } from "@/lib/admin-schemas";
import { saveProduct } from "@/app/admin/actions";
import { storeConfig } from "@/config/store";
import { Field, a11y } from "@/components/forms/Field";
import { MultiImageUpload } from "@/components/admin/ImageUpload";
import { Toggle } from "@/components/admin/AdminUi";
import { FormActions, Section } from "./FormBits";
import { useAdminSubmit } from "@/components/admin/useAdminSubmit";

export function ProductForm({ id, initial }: { id?: string; initial?: ProductFormValues }) {
  const { register, handleSubmit, control, setValue, getValues, setError, formState: { errors, isSubmitting, dirtyFields } } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: initial ?? { name: "", slug: "", category: storeConfig.categories[0].id, price: 0, stock: 0, description: "", ingredients: [], directions: "", safetyInformation: "", images: [], featured: false, isActive: true, comingSoon: false },
  });
  const submit = useAdminSubmit(setError);
  const e = (k: keyof ProductFormValues) => errors[k]?.message as string | undefined;

  return (
    <form onSubmit={handleSubmit((values) => submit(saveProduct({ id, values }), { redirectTo: "/admin/products" }))} noValidate className="space-y-6">
      <Section title="Basic details">
        <Field id="name" label="Product name" required error={e("name")} className="sm:col-span-2">
          <input className="field" {...a11y("name", e("name"))} {...register("name", { onChange: (ev) => { if (!id && !dirtyFields.slug) setValue("slug", slugify(ev.target.value)); } })} />
        </Field>
        <Field id="slug" label="URL slug" required error={e("slug")} hint="Used in the product URL: /products/your-slug">
          <input className="field font-mono text-sm" {...a11y("slug", e("slug"), true)} {...register("slug")} />
        </Field>
        <Field id="category" label="Category" required error={e("category")}>
          <select className="field" {...a11y("category", e("category"))} {...register("category")}>
            {storeConfig.categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
        </Field>
        <Field id="price" label={`Price (${storeConfig.currency.toUpperCase()})`} required error={e("price")}>
          <input type="number" step="0.01" min="0" className="field" {...a11y("price", e("price"))} {...register("price")} />
        </Field>
        <Field id="stock" label="Stock quantity" required error={e("stock")}>
          <input type="number" step="1" min="0" className="field" {...a11y("stock", e("stock"))} {...register("stock")} />
        </Field>
        <Field id="description" label="Description" error={e("description")} className="sm:col-span-2" hint="Avoid medical or cure claims.">
          <textarea rows={5} className="field" {...a11y("description", e("description"), true)} {...register("description")} />
        </Field>
        <div className="flex flex-wrap gap-6 sm:col-span-2">
          <Toggle label="Visible on website" {...register("isActive")} />
          <Toggle label="Coming soon (price hidden, not purchasable)" {...register("comingSoon")} />
          <Toggle label="Featured on homepage" {...register("featured")} />
        </div>
      </Section>
      <Section title="Images" description="Upload up to 6 images. Square images (1000×1000) look best.">
        <div className="sm:col-span-2">
          <Controller control={control} name="images" render={({ field }) => <MultiImageUpload folder="products" label="Product images" value={field.value ?? []} onChange={field.onChange} error={e("images")} />} />
        </div>
      </Section>
      <Section title="Product information" description="Only add information approved by the client. Leave empty to hide a section.">
        <Field id="ingredients" label="Ingredients (one per line)" className="sm:col-span-2">
          <textarea rows={4} className="field" id="ingredients" defaultValue={(getValues("ingredients") ?? []).join("\n")} onChange={(ev) => setValue("ingredients", toLines(ev.target.value), { shouldDirty: true })} />
        </Field>
        <Field id="directions" label="Directions" error={e("directions")}>
          <textarea rows={4} className="field" {...a11y("directions", e("directions"))} {...register("directions")} />
        </Field>
        <Field id="safetyInformation" label="Safety information" error={e("safetyInformation")}>
          <textarea rows={4} className="field" {...a11y("safetyInformation", e("safetyInformation"))} {...register("safetyInformation")} />
        </Field>
      </Section>
      <FormActions submitting={isSubmitting} cancelHref="/admin/products" label={id ? "Save changes" : "Create product"} />
    </form>
  );
}
