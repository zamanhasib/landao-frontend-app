import axios from "axios";
import configs from "configs";

export const getAdminBalance = async () => {
    const res = await axios.post(
        configs.serverConfigs.serverPath.ADMIN_PREFIX +
        configs.serverConfigs.serverPath.BALANCE_PREFIX
    )
    if (res.status === 200) {
        return res.data;
    }
}