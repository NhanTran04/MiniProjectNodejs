import * as categoryService from "../services/CategoryService.js";
import { CreateCategoryRequest, UpdateCategoryRequest } from "../dto/request/CategoryRequest.js";
import { CategoryResponse } from "../dto/response/CategoryResponse.js";

export const getCategories = async (req, res) => {
    try {
        const categories = await categoryService.getAll();
        res.json(categories.map(c => new CategoryResponse(c)));
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const getCategoryById = async (req, res) => {
    try {
        const category = await categoryService.getById(req.params.id);
        if (!category) return res.status(404).json({ message: "Category not found" });
        res.json(new CategoryResponse(category));
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const createCategory = async (req, res) => {
    try {
        const dto = new CreateCategoryRequest(req.body);
        const category = await categoryService.create(dto);
        res.status(201).json(new CategoryResponse(category));
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

export const updateCategory = async (req, res) => {
    try {
        const dto = new UpdateCategoryRequest(req.body);
        const updated = await categoryService.update(req.params.id, dto);
        if (!updated) return res.status(404).json({ message: "Category not found" });
        res.json(new CategoryResponse(updated));
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

export const deleteCategory = async (req, res) => {
    try {
        const deleted = await categoryService.remove(req.params.id);
        if (!deleted) return res.status(404).json({ message: "Category not found" });
        res.json({ message: "Category deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
