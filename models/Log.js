import mongoose from "mongoose";

const LogSchema = new mongoose.Schema(
  {
    type: { type: String, required: true }, // order_created | payment_success | payment_failed | user_registered ...
    message: { type: String, required: true },
    meta: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true }
);

export default mongoose.models.Log || mongoose.model("Log", LogSchema);
