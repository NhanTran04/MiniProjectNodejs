import * as permissionService from "../services/PermissionService.js";
import { CreatePermissionRequest, UpdatePermissionRequest } from "../dto/request/PermissionRequest.js";
import { PermissionResponse } from "../dto/response/PermissionResponse.js";

export const getPermissions = async (req, res) => {
    try {
        const permissions = await permissionService.getAll();
        res.json(permissions.map(p => new PermissionResponse(p)));
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const getPermissionById = async (req, res) => {
    try {
        const permission = await permissionService.getById(req.params.id);
        if (!permission) return res.status(404).json({ message: "Permission not found" });
        res.json(new PermissionResponse(permission));
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const createPermission = async (req, res) => {
    try {
        const dto = new CreatePermissionRequest(req.body);
        const permission = await permissionService.create(dto);
        res.status(201).json(new PermissionResponse(permission));
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

export const updatePermission = async (req, res) => {
    try {
        const dto = new UpdatePermissionRequest(req.body);
        const updated = await permissionService.update(req.params.id, dto);
        if (!updated) return res.status(404).json({ message: "Permission not found" });
        res.json(new PermissionResponse(updated));
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

export const deletePermission = async (req, res) => {
    try {
        const deleted = await permissionService.remove(req.params.id);
        if (!deleted) return res.status(404).json({ message: "Permission not found" });
        res.json({ message: "Permission deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
