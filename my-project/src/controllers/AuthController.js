import * as authService from "../services/AuthService.js";
import { verifyRefreshToken, generateAccessToken, generateRefreshToken } from "../utils/jwt.js";
import User from "../models/User.js";
import { CreateUserRequest } from "../dto/request/UserRequest.js";
import { create } from "../services/UserService.js";

export const register = async (req, res) => {
    try {
        const dto = new CreateUserRequest(req.body);
        if (await User.findOne({ username: dto.username }))
            return res.status(400).json({ message: "Username already exists" });

        const hash = await authService.hashPassword(dto.password);
        dto.password = hash;
        console.log("DTO:", dto);
        console.log("Spread DTO:", { ...dto });
        await create(dto);
        res.status(201).json({ message: "Created" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

export const login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const { user, accessToken, refreshToken } = await authService.login({ username, password });
        res.cookie("refreshToken", refreshToken, { httpOnly: true, secure: false, sameSite: "lax", maxAge: 7 * 24 * 60 * 60 * 1000 });
        res.json({
            accessToken,
            user: {
                id: user._id,
                username: user.username,
                role: user.role_id ? { id: user.role_id._id, name: user.role_id.name } : null,
            }
        });

    } catch (err) {
        res.status(401).json({ message: err.message });
    }
}

export const refresh = async (req, res) => {
    try {
        const token = req.cookies?.refreshToken;
        if (!token) return res.status(401).json({ message: "No refresh token" });
        let payload;
        try {
            payload = verifyRefreshToken(token);
            if (!payload)
                res.status()
        } catch (err) {
            return res.status(403).json({ message: "Invalid refresh token" });
        }

        const user = await User.findById(payload.id).populate({ path: "role_id", populate: { path: "permissions" } });
        if (!user) return res.status(403).json({ message: "Invalid user" });
        if (!user.refreshTokens?.includes(token)) return res.status(403).json({ message: "Refresh token revoked" });

        const newAccess = generateAccessToken({ id: user._id, username: user.username, roleId: user.role_id?._id || null });
        const newRefresh = generateRefreshToken({ id: user._id, username: user.username, roleId: user.role_id?._id || null });

        user.refreshTokens = user.refreshTokens.filter(t => t !== token);
        user.refreshTokens.push(newRefresh);
        await user.save();

        res.cookie("refreshToken", newRefresh, { httpOnly: true, secure: false, sameSite: "lax", maxAge: 7 * 24 * 60 * 60 * 1000 });
        res.json({ accessToken: newAccess });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

export const logout = async (req, res) => {
    try {
        const token = req.cookies?.refreshToken || req.body?.refreshToken;
        const user = req.user; // nếu user đã verify token trước đó
        if (token && user) {
            await authService.logout(user.id, token);
        }
        res.clearCookie("refreshToken");
        res.json({ message: "Logged out" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}