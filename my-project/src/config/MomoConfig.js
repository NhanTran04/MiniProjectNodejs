import dotenv from "dotenv";
dotenv.config();

export const momoConfig = {
    endpoint: process.env.MOMO_ENDPOINT,
    partnerCode: process.env.MOMO_PARTNER_CODE,
    accessKey: process.env.MOMO_ACCESS_KEY,
    secretKey: process.env.MOMO_SECRET_KEY,
    returnUrl: process.env.MOMO_RETURN_URL,
    notifyUrl: process.env.MOMO_NOTIFY_URL,
};