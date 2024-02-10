import axios from "axios";
import PaymobStrategy from "./paymob";

type PaymobPayload = {
    paymentId: number;
    data: string
}
type User = {
    id: number;
    firstName: string;
    lastName: string;
    email?: string;
    phone: string;
    address?: Address;
  };

type Address = {
    apartment: string;
    floor: string;
    building: string;
    street: string;
    city: string;
    country: string;
    state: string;
    zip_code: string;
}
export default class MobileWalletPaymobStrategy extends PaymobStrategy {
    integrationId: string;
    constructor() {
        super();
        this.integrationId = process.env.PAYMOB_MOBILE_WALLET_INTEGRATION_ID!
    }
    async getPaymentKey(user: User, amount: number): Promise<PaymobPayload> {
        let { orderId, token } = await this.createPayment(user, amount)
        let walletPayment = await this.identifyWalletPayment(token, user.phone);
        return {
            paymentId: orderId,
            data: walletPayment.iframe_redirection_url
        }
    }

    async identifyWalletPayment(token: string, phone: string) {
        try {
            let response = await axios.post(`${this.apiUrl}/acceptance/payments/pay`, {
                source: {
                    identifier: phone,
                    subtype: "WALLET"
                },
                payment_token: token
            })
            return response.data;
        } catch (error: any) {
            throw new Error(error);
        }
    }
}