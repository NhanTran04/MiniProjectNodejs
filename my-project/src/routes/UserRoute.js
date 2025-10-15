/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User management APIs
 */

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all users
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of users
 */

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Get user by ID
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User details
 *       404:
 *         description: User not found
 */

/**
 * @swagger
 * /api/users:
 *   post:
 *     summary: Create a new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [username, email, password, role_id]
 *             properties:
 *               username:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               role_id:
 *                 type: string 
 *     responses:
 *       201:
 *         description: User created
 */

/**
 * @swagger
 * /api/users/{id}:
 *   put:
 *     summary: Update user by ID
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *               email:
 *                 type: string
 *               role_id:
 *                 type: string
 *     responses:
 *       200:
 *         description: User updated
 */

/**
 * @swagger
 * /api/users/{id}:
 *   delete:
 *     summary: Delete user by ID
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User deleted
 */

import express from "express";
import {
    getUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
} from "../controllers/UserController.js";
import { verifyToken, preAuthorize } from "../middlewares/AuthMiddleware.js";

const router = express.Router();

router.get(
    "/",
    verifyToken,
    preAuthorize({ roles: ["ADMIN"], permissions: ["USER_VIEW"] }),
    getUsers
);

router.get(
    "/:id",
    verifyToken,
    preAuthorize({ roles: ["ADMIN", "USER"], permissions: ["USER_VIEW_DETAIL"] }),
    getUserById
);

router.post(
    "/",
    // verifyToken,
    // preAuthorize({ roles: ["ADMIN"], permissions: ["USER_CREATE"] }),
    createUser
);

router.put(
    "/:id",
    verifyToken,
    preAuthorize({ roles: ["ADMIN", "USER"], permissions: ["USER_UPDATE"] }),
    updateUser
);

router.delete(
    "/:id",
    verifyToken,
    preAuthorize({ roles: ["ADMIN"], permissions: ["USER_DELETE"] }),
    deleteUser
);

export default router;
