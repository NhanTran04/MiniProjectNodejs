import bcrypt, { hash } from "bcrypt"
import User from "../models/User.js"
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "../utils/jwt.js"
import { populate } from "dotenv"

const SALT_ROUNDS = 10

export const hashPassword = async (plain) => {
    return await bcrypt.hash(plain, SALT_ROUNDS);
}

export const comparePassword = async (plain, hash) => {
    return await bcrypt.compare(plain, hash);
}

export const login = async ({ username, password }) => {
    const user = await User.findOne({ username }).populate({
        path: "role_id", populate: { path: "permissions" }
    });
    if (!user)
        throw new Error("Invalid credentials");

    const ok = await comparePassword(password, user.password);
    if (!ok)
        throw new Error("Invalid credentials");

    const payload = { id: user._id, username: user.username, role: user.role_id?._id || null };
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    user.refreshTokens = user.refreshTokens || [];
    user.refreshTokens.push(refreshToken);
    await user.save();

    return { user, accessToken, refreshToken };
}

export const logout = async (userId, refreshToken) => {
    const user = await User.findById(userId);
    if (!user) return;
    user.refreshTokens = (user.refreshTokens || []).filter(t => t !== refreshToken);
    await user.save();
}

export const refreshTokens = async (oldRefreshToken) => {
    const decoded = verifyRefreshToken(oldRefreshToken);

    const user = await User.findById(decoded._id);
    if (!user || !user.refreshTokens.includes(oldRefreshToken))
        throw new Error("Invalid Token");

    const payload = { id: user._id, username: user.username, role: user.role_id?._id || null }
    const newAccessToken = generateAccessToken(payload);
    const newRefreshToken = generateRefreshToken(payload);

    user.refreshTokens = user.refreshTokens.filter(t => t !== oldRefreshToken);
    user.refreshTokens.push(newRefreshToken);
    user.save();

    return { accessToken: newAccessToken, refreshToken: newRefreshToken };
};