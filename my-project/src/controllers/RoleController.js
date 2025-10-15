import { CreateRoleRequest, UpdateRoleRequest } from "../dto/request/RoleRequest.js";
import * as roleService from "../services/RoleService.js"
import { RoleResponse } from "../dto/response/RoleResponse.js";

export const getRoles = async (req, res) => {
    try {
        const roles = await roleService.getAll();
        res.json(roles.map(r => new RoleResponse(r)));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getRoleById = async (req, res) => {
    try {
        const role = await roleService.getRoleById(req.params.id);
        if (!role) return res.status(404).json({ message: "Role not found" });
        res.status(200).json(new RoleResponse(role));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const createRole = async (req, res) => {
    try {
        const dto = new CreateRoleRequest(req.body);
        const role = await roleService.createRole(dto);
        return res.status(201).json(new RoleResponse(role));
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

export const updateRole = async (req, res) => {
    try {
        const dto = new UpdateRoleRequest(req.body);
        const role = await roleService.updateRole(req.params.id, dto);
        if (!role) return res.status(404).json({ message: "Role not found" });
        res.status(200).json(new RoleResponse(role));
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const deleteRole = async (req, res) => {
    try {
        const role = await roleService.deleteRole(req.params.id);
        if (!role) return res.status(404).json({ message: "Role not found" });
        res.status(204).json({ message: "Role deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};