import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const ServiceItemSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, maxlength: 80 },
    short: { type: String, required: true, maxlength: 200 },
    description: { type: String, required: true, maxlength: 2000 },
    highlights: { type: [String], default: [] },
    image: { type: String, required: true },
    imageAlt: { type: String, required: true, maxlength: 200 },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);
ServiceItemSchema.index({ isActive: 1, order: 1 });
export type ServiceItemDoc = InferSchemaType<typeof ServiceItemSchema>;
export const ServiceItem: Model<ServiceItemDoc> = models.ServiceItem || model("ServiceItem", ServiceItemSchema);
