import User from "../models/User.js";

export const getAll = async () => await User.find().populate("role_id");
export const getById = async (id) => await User.findById(id).populate("role_id");
export const create = async (data) => await new User(data).save();
export const update = async (id, data) => await User.findByIdAndUpdate(id, data, { new: true });
export const remove = async (id) => await User.findByIdAndDelete(id);
