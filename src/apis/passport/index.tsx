import axios from "axios";
import configs from "configs";

const getPassportList = async () => {
    const res = await axios.post(
        configs.serverConfigs.serverPath.PASSPORT_PREFIX +
        configs.serverConfigs.serverPath.GET_PREFIX
    );
    if (res.status === 200) {
        return res.data;
    }

}

const confirmPassport = async (currentPassport: any) => {
    const res = await axios.post(
        configs.serverConfigs.serverPath.PASSPORT_PREFIX +
        configs.serverConfigs.serverPath.UPDATE_PREFIX,
        {
            currentPassport: currentPassport
        }
    )
    if (res.status === 200) {
        return res.data;
    }
}

const confirmUSPassport = async (currentPassport: any, userData:any) => {
    const res = await axios.post(
        configs.serverConfigs.serverPath.PASSPORT_PREFIX +
        configs.serverConfigs.serverPath.US_PREFIX,
        {
            currentPassport: currentPassport,
            userData:userData
        }
    )
    if (res.status === 200) {
        return res.data;
    }
}

const deletePassport = async (currentPassport: any, reason: string) => {
    const res = await axios.post(
        configs.serverConfigs.serverPath.PASSPORT_PREFIX +
        configs.serverConfigs.serverPath.DELETE_PREFIX,
        {
            currentPassport: currentPassport,
            reason: reason
        }
    )
    if (res.status === 200) {
        return res.data;
    }
}

const passportApi = {
    getPassportList,
    confirmPassport,
    deletePassport,
    confirmUSPassport
}

export default passportApi;