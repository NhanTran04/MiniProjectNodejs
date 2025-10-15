import { PaymentService } from "../services/PaymentService.js";
import { PaymentRequestDTO } from "../dto/request/PaymentRequest.js";

export const PaymentController = {
    async create(req, res) {
        try {
            const paymentDTO = new PaymentRequestDTO(req.body);
            const result = await PaymentService.createPayment(paymentDTO);
            res.json({
                message: "Tạo thanh toán thành công",
                payUrl: result.payUrl,
                order_id: result.payment.order_id,
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: error.message });
        }
    },

    async momoNotify(req, res) {
        try {
            const data = req.body;
            await PaymentService.updatePaymentStatus(data.orderId, data);
            res.status(204).send();
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Lỗi callback MoMo" });
        }
    },
};
