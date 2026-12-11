import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const AppointmentSchema = new Schema(
  {
    bookingReference: { type: String, required: true, unique: true },
    customerName: { type: String, required: true },
    email: { type: String, required: true, lowercase: true, index: true },
    phone: { type: String, required: true },
    selectedService: { type: String, required: true },
    selectedPackage: { type: String, required: true },
    packagePrice: { type: Number, required: true }, // minor units
    preferredDate: { type: String, required: true },
    preferredTime: { type: String, required: true },
    timezone: { type: String, default: null },
    schedulingNotes: { type: String, default: "" },
    status: { type: String, enum: ["pending", "confirmed", "cancelled", "completed"], default: "pending", index: true },
    fingerprint: { type: String, index: true }, // duplicate-submission guard
  },
  { timestamps: true },
);
AppointmentSchema.index({ preferredDate: 1, status: 1 });

export type AppointmentDoc = InferSchemaType<typeof AppointmentSchema>;
export const Appointment: Model<AppointmentDoc> = models.Appointment || model("Appointment", AppointmentSchema);
