import axios from "axios";
import configs from "configs";

interface buyLNTProps {
    userData: any
    amount: number
    type: number
    network: number
    realBalance : number
}

export const buyLNT = async ({ userData, amount, type, network, realBalance }: buyLNTProps) => {
    const res = await axios.post(configs.serverConfigs.serverPath.PAYMENT_PREFIX + configs.serverConfigs.serverPath.BUY_PREFIX + configs.serverConfigs.serverPath.LNT_PREFIX, {
        userData,
        amount,
        type,
        network,
        realBalance
    })
    if (res.status === 200) {
        return res.data
    }

}

export const buyLGT = async ({ userData, amount, type, network, realBalance }: buyLNTProps) => {
    const res = await axios.post(configs.serverConfigs.serverPath.PAYMENT_PREFIX + configs.serverConfigs.serverPath.BUY_PREFIX + configs.serverConfigs.serverPath.LGT_PREFIX, {
        userData,
        amount,
        type,
        network,
        realBalance
    })
    if (res.status === 200) {
        return res.data
    }

}