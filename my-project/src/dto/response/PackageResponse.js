export class PackageResponse {
    constructor(pkg) {
        this.id = pkg._id;
        this.name = pkg.name;
        this.duration = pkg.duration;
        this.price = pkg.price;
        this.description = pkg.description;
        this.created_at = pkg.created_at;
    }
}