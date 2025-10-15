import { PackageService } from "../services/PackageService.js";
import { PackageRequest } from "../dto/request/PackageRequest.js";
import { PackageResponse } from "../dto/response/PackageResponse.js";

export const PackageController = {
    async getAll(req, res) {
        try {
            const packages = await PackageService.getAllPackages();
            return res.status(200).json(packages.map(pkg => new PackageResponse(pkg)));
        } catch (err) {
            console.error("Lỗi khi lấy danh sách package:", err);
            return res.status(500).json({ message: "Lỗi server khi lấy danh sách gói" });
        }
    },

    async getById(req, res) {
        try {
            const { id } = req.params;
            const pkg = await PackageService.getPackageById(id);

            if (!pkg) {
                return res.status(404).json({ message: "Không tìm thấy gói dịch vụ" });
            }

            return res.status(200).json(new PackageResponse(pkg));
        } catch (err) {
            console.error("Lỗi khi lấy package:", err);
            return res.status(500).json({ message: "Lỗi server khi lấy gói dịch vụ" });
        }
    },

    async create(req, res) {
        try {
            const { name, duration, price, description } = req.body;

            if (!name || !duration || !price) {
                return res.status(400).json({ message: "Thiếu thông tin bắt buộc: name, duration, price" });
            }

            const dto = new PackageRequest({ name, duration, price, description });
            const newPackage = await PackageService.createPackage(dto);

            return res.status(201).json(new PackageResponse(newPackage));
        } catch (err) {
            console.error("Lỗi khi tạo package:", err);
            return res.status(500).json({ message: "Không thể tạo gói dịch vụ" });
        }
    },

    async update(req, res) {
        try {
            const { id } = req.params;
            const { name, duration, price, description } = req.body;

            const existing = await PackageService.getPackageById(id);
            if (!existing) {
                return res.status(404).json({ message: "Không tìm thấy gói dịch vụ để cập nhật" });
            }

            const updatedData = { name, duration, price, description };
            const updated = await PackageService.updatePackage(id, updatedData);

            return res.status(200).json(new PackageResponse(updated));
        } catch (err) {
            console.error("Lỗi khi cập nhật package:", err);
            return res.status(500).json({ message: "Không thể cập nhật gói dịch vụ" });
        }
    },

    async delete(req, res) {
        try {
            const { id } = req.params;
            const deleted = await PackageService.deletePackage(id);

            if (!deleted) {
                return res.status(404).json({ message: "Không tìm thấy gói để xóa" });
            }

            return res.status(204).send();
        } catch (err) {
            console.error("Lỗi khi xóa package:", err);
            return res.status(500).json({ message: "Không thể xóa gói dịch vụ" });
        }
    },
};
