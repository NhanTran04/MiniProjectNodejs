import mongoose from "mongoose";

const packageSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        duration: { type: Number, required: true }, // số ngày
        price: { type: Number, required: true },
        description: { type: String },
    },
    { timestamps: { createdAt: "created_at", updatedAt: false } } // chỉ lưu created_at
);

const Package = mongoose.model("Package", packageSchema);
export default Package;
