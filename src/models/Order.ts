import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const OrderSchema = new Schema(
  {
    orderReference: { type: String, required: true, unique: true },
    customerDetails: { name: String, email: { type: String, lowercase: true }, phone: String },
    shippingAddress: { line1: String, line2: String, city: String, state: String, postalCode: String, country: String },
    items: [
      {
        _id: false,
        productId: { type: Schema.Types.ObjectId, ref: "Product" },
        name: String,
        slug: String,
        unitPriceInMinorUnits: Number,
        quantity: Number,
        lineTotalInMinorUnits: Number,
      },
    ],
    subtotal: { type: Number, required: true },
    shipping: { type: Number, default: 0 },
    tax: { type: Number, default: 0 },
    total: { type: Number, required: true },
    currency: { type: String, default: "usd" },
    stripeSessionId: { type: String, index: { unique: true, sparse: true } },
    stripePaymentIntentId: { type: String, index: { sparse: true } },
    paymentStatus: { type: String, enum: ["unpaid", "paid", "failed", "expired", "refunded"], default: "unpaid", index: true },
    orderStatus: { type: String, enum: ["pending", "processing", "fulfilled", "cancelled"], default: "pending" },
    stockDeducted: { type: Boolean, default: false },
  },
  { timestamps: true },
);
OrderSchema.index({ "customerDetails.email": 1, createdAt: -1 });

export type OrderDoc = InferSchemaType<typeof OrderSchema>;
export const Order: Model<OrderDoc> = models.Order || model("Order", OrderSchema);
