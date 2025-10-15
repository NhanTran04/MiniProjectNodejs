export class CreatePermissionRequest {
    constructor({ name, description }) {
        this.name = name;
        this.description = description;
    }
}

export class UpdatePermissionRequest {
    constructor({ name, description }) {
        this.name = name;
        this.description = description;
    }
}
