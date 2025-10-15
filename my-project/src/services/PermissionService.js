import Permission from "../models/Permission.js";

export const getAll = async () => await Permission.find();
export const getById = async (id) => await Permission.findById(id);
export const create = async (data) => await new Permission(data).save();
export const update = async (id, data) => await Permission.findByIdAndUpdate(id, data, { new: true });
export const remove = async (id) => await Permission.findByIdAndDelete(id);
