import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const PackageItemSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true, maxlength: 60 },
    priceInMinorUnits: { type: Number, required: true, min: 0 },
    features: { type: [String], default: [] },
    style: { type: String, enum: ["silver", "gold", "platinum"], default: "silver" },
    highlight: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);
PackageItemSchema.index({ isActive: 1, order: 1 });
export type PackageItemDoc = InferSchemaType<typeof PackageItemSchema>;
export const PackageItem: Model<PackageItemDoc> = models.PackageItem || model("PackageItem", PackageItemSchema);
