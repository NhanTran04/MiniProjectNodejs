export class CreateUserRequest {
    constructor({ role_id, firstName, lastName, gender, birthday, email, address, phone, username, password, avatar }) {
        Object.assign(this, { role_id, firstName, lastName, gender, birthday, email, address, phone, username, password, avatar });
    }
}

export class UpdateUserRequest {
    constructor({ role_id, firstName, lastName, gender, birthday, email, address, phone, password, avatar }) {
        Object.assign(this, { role_id, firstName, lastName, gender, birthday, email, address, phone, password, avatar });
    }
}
