export class CreateRoleRequest {
    constructor({ name, description, permissions }) {
        this.name = name;
        this.description = description;
        this.permissions = permissions || []; // optional
    }
}

export class UpdateRoleRequest {
    constructor({ name, description, permissions }) {
        this.name = name;
        this.description = description;
        this.permissions = permissions || [];
    }
}
