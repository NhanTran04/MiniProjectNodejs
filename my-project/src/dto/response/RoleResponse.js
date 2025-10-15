export class RoleResponse {
    constructor(role) {
        this.id = role._id;
        this.name = role.name;
        this.description = role.description;
        this.permissions = role.permissions?.map(p => ({
            id: p._id,
            name: p.name,
            description: p.description
        })) || [];
    }
}