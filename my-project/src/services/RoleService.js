import Role from "../models/Role.js";

export const getAll = async () => {
    return await Role.find().populate("permissions");
};

export const getRoleById = async (id) => {
    return await Role.findById(id).populate("permissions");
};

export const createRole = async (data) => {
    const role = new Role(data);//must to check?
    return await role.save();
};

export const updateRole = async (id, data) => {
    return await Role.findByIdAndUpdate(id, data, { new: true });//
};

export const deleteRole = async (id) => {
    return await Role.findByIdAndDelete(id);
};