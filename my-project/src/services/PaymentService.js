import Payment from "../models/Payment.js";
import { createMoMoPayment } from "./MomoService.js";

export const PaymentService = {
    async createPayment(paymentDTO) {
        const orderId = `ORDER_${Date.now()}`;
        const orderInfo = `Thanh toán gói ${paymentDTO.package_id} cho user ${paymentDTO.user_id}`;

        // Lưu bản ghi payment ban đầu
        const payment = await Payment.create({
            ...paymentDTO,
            order_id: orderId,
            status: "PENDING",
        });

        // Gọi API MoMo
        const momoRes = await createMoMoPayment(orderId, paymentDTO.amount, orderInfo);

        if (momoRes.resultCode === 0) {
            return {
                payment,
                payUrl: momoRes.payUrl,
            };
        } else {
            throw new Error("Không thể tạo thanh toán MoMo");
        }
    },

    async updatePaymentStatus(orderId, data) {
        const status = data.resultCode === 0 ? "SUCCESS" : "FAILED";
        const is_pay = data.resultCode === 0;

        return await Payment.findOneAndUpdate(
            { order_id: orderId },
            {
                status,
                is_pay,
                transaction_id: data.transId,
                paid_at: is_pay ? new Date() : null,
                response_message: data.message,
            },
            { new: true }
        );
    },
};
