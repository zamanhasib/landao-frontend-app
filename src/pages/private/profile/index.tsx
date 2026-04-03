import { useEffect, useState } from "react";
import ProfilePageUI from "./ui";
import { formatValue, getDateFromTimeStamp } from "utils/other.util";
import { shortenAddress } from "utils/payment.util";
import { getTransactions } from "apis/payment/get";
import { getTotalBalance } from "utils/payment.util";
import { useSelector, useDispatch } from "react-redux";
import { actions as userActions } from 'store/user.slice';
import { useNavigate } from "react-router-dom";
import configs from "configs";
import { openNotification } from "utils/toast.util";

export default function ProfilePage() {

    const userData = useSelector((state: any) => state.user.userData);
    const [trxs, setTrxs] = useState([]);
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const navigator = useNavigate();

    useEffect(() => {
        if (!!userData.balance) {
            const tempTrxs = userData.trxs || [];
            const filteredTimeStamp = tempTrxs.map((item: any) => {
                const time = getDateFromTimeStamp(item.timeStamp);
                const shortFrom = shortenAddress(item.from);
                const shortTo = shortenAddress(item.to);
                const value = formatValue(item.value, item.tokenSymbol && item.tokenSymbol.toLowerCase());
                return { ...item, timeStamp: time, from: shortFrom, to: shortTo, value: value };
            })

            setTrxs(filteredTimeStamp);
        } else {
            if (!!userData.payment) {
                getTrxs();
            }
        }

    }, [userData._id])

    const getTrxs = async () => {
        setLoading(true);
        const res = await getTransactions(userData);

        const updatedUserData = {
            ...userData,
            trxs: res.trxs,
            trxsLength: res.totalLength
        };

        const tempTrxs = res?.trxs || [];

        tempTrxs.sort((a: any, b: any) => b.timeStamp - a.timeStamp);

        const filteredTimeStamp = tempTrxs.map((item: any) => {
            const time = getDateFromTimeStamp(item?.timeStamp);
            const shortFrom = shortenAddress(item?.from);
            const shortTo = shortenAddress(item?.to);
            const value = formatValue(item?.value, item?.tokenSymbol?.toLowerCase());
            return { ...item, timeStamp: time, from: shortFrom, to: shortTo, value: value };
        })
        dispatch(userActions.setUserData(updatedUserData));
        setTrxs(filteredTimeStamp);
        setLoading(false);

        await getTotal(updatedUserData);
    }

    const getTotal = async (data: any) => {
        try {
            const totalBalance = await getTotalBalance(data);
            const finalUserData = {
                ...data,
                balance: totalBalance,
            };

            if (!!totalBalance) {

                dispatch(userActions.setUserData(finalUserData));
            }


        } catch (err: any) {
            switch (err.response.data.msg) {
                case 'TOKEN IS INVALID':
                    navigator(configs.appConfigs.appPath.SIGNIN_PREFIX);
                    openNotification('Token is invalid.')
                    break;
                default:
                    openNotification(err.response.data.msg)
                    break;
            }
        }
    }

    return (
        <ProfilePageUI
            userData={userData}
            trxs={trxs}
            loading={loading}
        />
    )
}