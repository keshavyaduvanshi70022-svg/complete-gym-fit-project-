import mongoose from "mongoose";
const subscriptionSchema = new mongoose.Schema({
  member: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  plan: { type: mongoose.Schema.Types.ObjectId, ref: "Plan", required: true },
  startDate: { type: Date, required: true },
  expiryDate: { type: Date, required: true },
  amountPaid: { type: Number, required: true, min: 0 },
  status: { type: String, enum: ["active", "expired", "cancelled"], default: "active" }
}, { timestamps: true });
export default mongoose.model("Subscription", subscriptionSchema);
