import getPaymentApi from "./get";
import sentPaymentAPI from "./send";

const paymentApi = {
    get: getPaymentApi,
    send: sentPaymentAPI
}

export default paymentApi;