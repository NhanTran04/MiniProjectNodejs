export class PaymentResponseDTO {
    constructor(payment) {
        this.id = payment._id;
        this.user_id = payment.user_id;
        this.package_id = payment.package_id;
        this.amount = payment.amount;
        this.payment_method = payment.payment_method;
        this.transaction_id = payment.transaction_id;
        this.order_id = payment.order_id;
        this.is_pay = payment.is_pay;
        this.status = payment.status;
        this.paid_at = payment.paid_at;
    }
}