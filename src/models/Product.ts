import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const ProductSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 160 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, default: "" },
    category: { type: String, required: true, index: true },
    priceInMinorUnits: { type: Number, required: true, min: 0, validate: Number.isInteger },
    currency: { type: String, default: "usd", lowercase: true },
    images: { type: [String], default: [] },
    ingredients: { type: [String], default: [] },
    directions: { type: String, default: "" },
    safetyInformation: { type: String, default: "" },
    stock: { type: Number, default: 0, min: 0 },
    featured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    isDemo: { type: Boolean, default: false },
    /** Shown on the site with "Coming Soon"; price hidden and purchase blocked. */
    comingSoon: { type: Boolean, default: false },
  },
  { timestamps: true },
);
ProductSchema.index({ isActive: 1, featured: 1, createdAt: -1 });
ProductSchema.index({ isActive: 1, category: 1, priceInMinorUnits: 1 });
ProductSchema.index({ name: "text", description: "text" });

export type ProductDoc = InferSchemaType<typeof ProductSchema>;
export const Product: Model<ProductDoc> = models.Product || model("Product", ProductSchema);
