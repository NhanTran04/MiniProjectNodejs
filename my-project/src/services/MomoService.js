import axios from "axios";
import crypto from "crypto";
import { momoConfig } from "../config/MomoConfig.js";

export async function createMoMoPayment(orderId, amount, orderInfo) {
    const requestId = orderId + new Date().getTime();
    const extraData = "";
    const orderType = "momo_wallet";

    const rawSignature = `accessKey=${momoConfig.accessKey}&amount=${amount}&extraData=${extraData}&ipnUrl=${momoConfig.notifyUrl}&orderId=${orderId}&orderInfo=${orderInfo}&partnerCode=${momoConfig.partnerCode}&redirectUrl=${momoConfig.returnUrl}&requestId=${requestId}&requestType=captureWallet`;

    const signature = crypto
        .createHmac("sha256", momoConfig.secretKey)
        .update(rawSignature)
        .digest("hex");

    const body = {
        partnerCode: momoConfig.partnerCode,
        accessKey: momoConfig.accessKey,
        requestId,
        amount,
        orderId,
        orderInfo,
        redirectUrl: momoConfig.returnUrl,
        ipnUrl: momoConfig.notifyUrl,
        extraData,
        requestType: "captureWallet",
        signature,
        lang: "vi",
    };

    const { data } = await axios.post(momoConfig.endpoint, body, {
        headers: { "Content-Type": "application/json" },
    });

    return data;
}
