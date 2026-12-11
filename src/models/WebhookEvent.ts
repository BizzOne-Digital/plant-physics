import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const WebhookEventSchema = new Schema({
  providerEventId: { type: String, required: true, unique: true },
  eventType: { type: String, required: true },
  processedAt: { type: Date, default: Date.now },
});
export type WebhookEventDoc = InferSchemaType<typeof WebhookEventSchema>;
export const WebhookEvent: Model<WebhookEventDoc> = models.WebhookEvent || model("WebhookEvent", WebhookEventSchema);
