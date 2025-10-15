import Package from "../models/Package.js";

export const PackageService = {
    async getAllPackages() {
        return await Package.find().sort({ createdAt: -1 });
    },

    async getPackageById(id) {
        return await Package.findById(id);
    },

    async createPackage(dto) {
        return await Package.create(dto);
    },

    async updatePackage(id, data) {
        return await Package.findByIdAndUpdate(id, data, { new: true });
    },

    async deletePackage(id) {
        const result = await Package.findByIdAndDelete(id);
        return result;
    },
};
