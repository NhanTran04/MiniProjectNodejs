import Category from "../models/Category.js";

export const getAll = async () => await Category.find();
export const getById = async (id) => await Category.findById(id);
export const create = async (data) => await new Category(data).save();
export const update = async (id, data) => await Category.findByIdAndUpdate(id, data, { new: true });
export const remove = async (id) => await Category.findByIdAndDelete(id);
