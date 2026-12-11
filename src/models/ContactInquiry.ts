import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const ContactInquirySchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, lowercase: true },
    phone: { type: String, default: "" },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    fingerprint: { type: String, index: true },
  },
  { timestamps: true },
);
export type ContactInquiryDoc = InferSchemaType<typeof ContactInquirySchema>;
export const ContactInquiry: Model<ContactInquiryDoc> = models.ContactInquiry || model("ContactInquiry", ContactInquirySchema);
