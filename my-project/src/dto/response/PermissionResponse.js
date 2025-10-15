export class PermissionResponse {
    constructor(permission) {
        this.id = permission._id;
        this.name = permission.name;
        this.description = permission.description;
        this.createdAt = permission.createdAt;
    }
}
