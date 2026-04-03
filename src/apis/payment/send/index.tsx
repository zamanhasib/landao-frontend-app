import axios from "axios";
import configs from "configs";

interface coinProps {
    userData: any,
    address: string,
    amount: string,
    type: number
}

interface tokenProps {
    userData: any,
    address: string,
    amount: string,
    network: number,
    type: number
}

export const sendCoin = async ({ userData, address, amount, type }: coinProps) => {
    const res = await axios.post(
        configs.serverConfigs.serverPath.PAYMENT_PREFIX +
        configs.serverConfigs.serverPath.SEND_PREFIX +
        configs.serverConfigs.serverPath.COIN_PREFIX, {
        userData: userData,
        address: address,
        amount: amount,
        type: type
    })
    if (res.status === 200) {
        return res.data;
    }


}

export const sendBTC = async ({ userData, address, amount }: coinProps) => {
    try {
        const res = await axios.post(
            configs.serverConfigs.serverPath.PAYMENT_PREFIX +
            configs.serverConfigs.serverPath.SEND_PREFIX +
            configs.serverConfigs.serverPath.BTC_PREFIX, {
            userData: userData,
            address: address,
            amount: amount
        })
        if (res.status === 200) {
            return res.data;
        }

    } catch (err: any) {
        return err.response.data.msg
    }
}

export const sendToken = async ({ userData, address, amount, network, type }: tokenProps) => {
    try {
        const res = await axios.post(
            configs.serverConfigs.serverPath.PAYMENT_PREFIX +
            configs.serverConfigs.serverPath.SEND_PREFIX +
            configs.serverConfigs.serverPath.TOKEN_PREFIX, {
            userData: userData,
            address: address,
            amount: amount,
            network: network,
            type: type
        })
        if (res.status === 200) {
            return res.data;
        }

    } catch (err: any) {
        return err.response.data
    }
}


const sentPaymentAPI = {
    sendCoin,
    sendBTC,
    sendToken
}

export default sentPaymentAPI;