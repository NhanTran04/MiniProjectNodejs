// models/Payment.js
import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
    {
        user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        package_id: { type: mongoose.Schema.Types.ObjectId, ref: "Package", required: true },
        amount: { type: Number, required: true },
        payment_method: { type: String, default: "MOMO" },
        transaction_id: { type: String },
        is_pay: { type: Boolean, default: false },
        expired_at: { type: Date },
        paid_at: { type: Date },
        status: {
            type: String,
            enum: ["PENDING", "SUCCESS", "FAILED", "REFUNDED"],
            default: "PENDING",
        },
        order_id: { type: String, unique: true },
        response_message: { type: String },
    },
    { timestamps: true }
);

const Payment = mongoose.model("Payment", paymentSchema);
export default Payment;
