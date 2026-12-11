import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const GalleryItemSchema = new Schema(
  {
    title: { type: String, default: "", maxlength: 120 },
    caption: { type: String, default: "", maxlength: 300 },
    image: { type: String, required: true },
    alt: { type: String, required: true, maxlength: 200 },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);
GalleryItemSchema.index({ isActive: 1, order: 1 });
export type GalleryItemDoc = InferSchemaType<typeof GalleryItemSchema>;
export const GalleryItem: Model<GalleryItemDoc> = models.GalleryItem || model("GalleryItem", GalleryItemSchema);
