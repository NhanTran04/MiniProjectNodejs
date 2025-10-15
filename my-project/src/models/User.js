import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    role_id: { type: mongoose.Schema.Types.ObjectId, ref: "Role" },
    firstName: String,
    lastName: String,
    gender: { type: String, enum: ["male", "female", "other"] },
    birthday: Date,
    email: { type: String, unique: true },
    address: String,
    phone: String,
    username: { type: String, unique: true },
    password: String,
    avatar: String,
    refreshTokens: [String],
}, { timestamps: true });

const User = mongoose.model("User", userSchema);
export default User;
