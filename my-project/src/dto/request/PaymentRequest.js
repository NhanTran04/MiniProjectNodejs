export class PaymentRequest {
    constructor({ user_id, package_id, amount }) {
        this.user_id = user_id;
        this.package_id = package_id;
        this.amount = amount;
    }
}