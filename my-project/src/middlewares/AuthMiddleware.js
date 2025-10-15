import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const verifyToken = async (req, res, next) => {
    try {
        const authHeader = req.headers["authorization"];
        const token = authHeader && authHeader.split(" ")[1];
        if (!token) return res.status(401).json({ message: "No token" });

        const payload = jwt.verify(token, process.env.JWT_ACCESS_SECRET)
        const user = await User.findById(payload.id).populate({ path: "role_id", populate: { path: "permissions" } });
        if (!user) return res.status(401).json({ message: "Invalid token" });

        req.user = {
            id: user._id,
            username: user.username,
            role: user.role_id ? {
                id: user.role_id._id,
                name: user.role_id.name,
                permissions: user.role_id.permissions || []
            } : null
        };
        next();

    } catch (err) {
        return res.status(403).json({ message: "Token invalid or expired" });
    }
}

export const preAuthorize = ({ roles = [], permissions = [] }) => {
    return (req, res, next) => {
        const user = req.user;
        if (!user)
            return res.status(401).json({ message: "Unauthorized" });
        const userRole = user.role?.name;
        const userPermissions = (user.role?.permissions || []).map(p => p.name);

        if (roles.length && !roles.includes(userRole)) {
            return res.status(403).json({ message: "Access denied: role not allowed" });
        }

        if (permissions.length && !permissions.some(p => userPermissions.includes(p))) {
            return res.status(403).json({ message: "Access denied: permission missing" });
        }

        next();
    };
};

// export const authorize = (permissionName) => {
//   return (req, res, next) => {
//     const userPermissions = (req.user?.role?.permissions || []).map(p => p.name);
//     if (!userPermissions.includes(permissionName)) {
//       return res.status(403).json({ message: "Forbidden" });
//     }
//     next();
//   };
// };