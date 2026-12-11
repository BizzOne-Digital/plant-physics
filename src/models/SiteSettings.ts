import { Schema, model, models, type Model } from "mongoose";

/** Single document (key: "main") holding editable page content. Shape mirrors SiteContent in config/content-defaults. */
const SiteSettingsSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: "main" },
    content: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true, minimize: false },
);
export const SiteSettings: Model<{ key: string; content: Record<string, unknown> }> = models.SiteSettings || model("SiteSettings", SiteSettingsSchema);
