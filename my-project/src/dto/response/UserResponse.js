export class UserResponse {
    constructor(user) {
        this.id = user._id;
        this.role_id = user.role_id;
        this.firstName = user.firstName;
        this.lastName = user.lastName;
        this.gender = user.gender;
        this.email = user.email;
        this.username = user.username;
        this.phone = user.phone;
        this.address = user.address;
        this.avatar = user.avatar;
        this.createdAt = user.createdAt;
    }
}
