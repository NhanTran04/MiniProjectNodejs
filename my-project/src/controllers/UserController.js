import * as userService from "../services/UserService.js";
import { CreateUserRequest, UpdateUserRequest } from "../dto/request/UserRequest.js";
import { UserResponse } from "../dto/response/UserResponse.js";

export const getUsers = async (req, res) => {
    try {
        const users = await userService.getAll();
        res.json(users.map(u => new UserResponse(u)));
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const getUserById = async (req, res) => {
    try {
        const user = await userService.getById(req.params.id);
        if (!user) return res.status(404).json({ message: "User not found" });
        res.json(new UserResponse(user));
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const createUser = async (req, res) => {
    try {
        const dto = new CreateUserRequest(req.body);
        const user = await userService.create(dto);
        res.status(201).json(new UserResponse(user));
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

export const updateUser = async (req, res) => {
    try {
        const dto = new UpdateUserRequest(req.body);
        const updated = await userService.update(req.params.id, dto);
        if (!updated) return res.status(404).json({ message: "User not found" });
        res.json(new UserResponse(updated));
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

export const deleteUser = async (req, res) => {
    try {
        const deleted = await userService.remove(req.params.id);
        if (!deleted) return res.status(404).json({ message: "User not found" });
        res.json({ message: "User deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
