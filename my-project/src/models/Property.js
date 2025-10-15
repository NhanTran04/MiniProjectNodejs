import mongoose from "mongoose";

const propertySchema = new mongoose.Schema({
    category_id: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    image: String,
    description: String,
    expire_at: Date,
    price: Number,
    location: String,
    is_active: { type: Boolean, default: true },
    property_type: { type: String, enum: ["rent", "sale"], default: "sale" },
    created_at: { type: Date, default: Date.now }
});

const Property = mongoose.model("Property", propertySchema);
export default Property;
