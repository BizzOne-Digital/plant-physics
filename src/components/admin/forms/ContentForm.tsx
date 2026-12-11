"use client";
import { Controller, useForm, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { siteContentSchema, type SiteContent } from "@/config/content-defaults";
import { saveSiteContent } from "@/app/admin/actions";
import { Field, a11y } from "@/components/forms/Field";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { FormActions, Section } from "./FormBits";
import { useAdminSubmit } from "@/components/admin/useAdminSubmit";

export function ContentForm({ initial }: { initial: SiteContent }) {
  const { register, handleSubmit, control, setError, formState: { errors, isSubmitting } } = useForm<SiteContent>({ resolver: zodResolver(siteContentSchema), defaultValues: initial });
  const submit = useAdminSubmit(setError);
  const err = (path: string) => {
    let cur: unknown = errors;
    for (const p of path.split(".")) cur = (cur as Record<string, unknown> | undefined)?.[p];
    return (cur as { message?: string } | undefined)?.message;
  };
  const text = (path: FieldPath<SiteContent>, label: string, o: { area?: number; span?: boolean; hint?: string; type?: string } = {}) => {
    const id = path.replace(/\./g, "-");
    return (
      <Field id={id} label={label} error={err(path)} hint={o.hint} className={o.span ? "sm:col-span-2" : undefined}>
        {o.area ? <textarea rows={o.area} className="field" {...a11y(id, err(path), !!o.hint)} {...register(path)} /> : <input type={o.type ?? "text"} className="field" {...a11y(id, err(path), !!o.hint)} {...register(path)} />}
      </Field>
    );
  };
  const image = (path: FieldPath<SiteContent>, label: string, aspect?: string) => (
    <Controller control={control} name={path} render={({ field }) => <ImageUpload folder="pages" label={label} aspect={aspect} value={(field.value as string) ?? ""} onChange={field.onChange} error={err(path)} />} />
  );

  return (
    <form onSubmit={handleSubmit((v) => submit(saveSiteContent(v)))} noValidate className="space-y-6">
      <Section title="Homepage hero" description="The large banner at the top of the homepage.">
        {text("hero.eyebrow", "Small eyebrow text")}
        {text("hero.title", "Main heading (gold)")}
        {text("hero.subtitle", "Second heading")}
        {text("hero.subtitleAccent", "Second heading accent (italic gold)")}
        {text("hero.description", "Description", { area: 3, span: true })}
        {image("hero.image", "Desktop image (2400×1200)", "aspect-[2/1]")}
        {image("hero.mobileImage", "Mobile image (1080×1600, optional)", "aspect-[2/3] max-w-[200px]")}
        {text("hero.imageAlt", "Image description (alt text)", { span: true })}
      </Section>
      <Section title="About / philosophy section">
        {text("about.eyebrow", "Eyebrow")}
        {text("about.title", "Heading")}
        {text("about.titleAccent", "Heading accent (italic)", { span: true })}
        {text("about.body1", "Paragraph 1", { area: 4, span: true })}
        {text("about.body2", "Paragraph 2 (optional)", { area: 3, span: true })}
        {image("about.image", "Main image (1400×1100)")}
        {image("about.secondaryImage", "Small overlay image (optional)")}
        {text("about.imageAlt", "Main image description")}
        {text("about.secondaryImageAlt", "Small image description")}
      </Section>
      <Section title="Meet our expert">
        {text("expert.name", "Name")}
        {text("expert.title", "Title / role")}
        {text("expert.bio", "Short bio", { area: 3, span: true })}
        {text("expert.quote", "Highlight quote (optional)", { span: true })}
        {image("expert.photo", "Portrait (1000×1200). Leave empty to show the placeholder.", "aspect-[5/6] max-w-[240px]")}
      </Section>
      <Section title="Final call-to-action banner">
        {text("cta.title", "Heading")}
        {text("cta.text", "Text", { area: 2 })}
        {image("cta.image", "Background image (1920×900)", "aspect-[2/1]")}
      </Section>
      <Section title="Business hours" description="Leave hours empty until confirmed. When set, they appear on the site and limit booking times.">
        {text("business.openingDays", "Opening days", { hint: "e.g. Monday – Friday" })}
        {text("business.timezone", "Timezone", { hint: "IANA name, e.g. America/Los_Angeles" })}
        {text("business.hoursOpen", "Opening time", { type: "time" })}
        {text("business.hoursClose", "Closing time", { type: "time" })}
      </Section>
      <FormActions submitting={isSubmitting} label="Save page content" />
    </form>
  );
}
