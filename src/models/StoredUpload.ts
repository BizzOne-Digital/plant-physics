import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const StoredUploadSchema = new Schema(
  {
    folder: { type: String, required: true, validate: (v: string) => ["products", "gallery", "pages", "misc"].includes(v) },
    filename: { type: String, required: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
    data: { type: Buffer, required: true },
  },
  { timestamps: true },
);
StoredUploadSchema.index({ folder: 1, filename: 1 }, { unique: true });

export type StoredUploadDoc = InferSchemaType<typeof StoredUploadSchema>;
export const StoredUpload: Model<StoredUploadDoc> = models.StoredUpload || model("StoredUpload", StoredUploadSchema);
