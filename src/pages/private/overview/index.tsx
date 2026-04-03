

import { useEffect, useState } from "react";
import OverviewPageUI from "./ui";
import { formatValue, getDateFromTimeStamp } from "utils/other.util";
import { shortenAddress } from "utils/payment.util";
import { useSelector, useDispatch } from "react-redux";
import { getTransactions } from "apis/payment/get";
import { getTotalBalance } from "utils/payment.util";
import { actions as userActions } from 'store/user.slice';
import { useNavigate } from "react-router-dom";
import { openNotification } from "utils/toast.util";
import configs from "configs";

export default function OverviewPage() {

    const userData = useSelector((state: any) => state.user.userData);
    const [totalBalance, setTotalBalance] = useState<{ label: string; value: any; }[] | null>([]);
    const [trxs, setTrxs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [trxLoading, setTrxLoading] = useState(false);
    const dispatch = useDispatch();
    const navigator = useNavigate();

    useEffect(() => {
        if (!!userData.balance) {
            const allBalance = [
                {
                    label: "ETH",
                    value: userData.balance.ETH
                },
                {
                    label: "BNB",
                    value: userData.balance.BNB
                },
                {
                    label: "BUSD",
                    value: userData.balance.BUSD
                },
                {
                    label: "USDT",
                    value: userData.balance.USDT
                },
                {
                    label: "POLYGON",
                    value: userData.balance.POLYGON
                }
            ]

            const tempTrxs = userData.trxs || [];
            const filteredTimeStamp = tempTrxs.map((item: any) => {
                const time = getDateFromTimeStamp(item.timeStamp);
                const shortFrom = shortenAddress(item.from);
                const shortTo = shortenAddress(item.to);
                const value = formatValue(item.value, item.tokenSymbol && item.tokenSymbol.toLowerCase());
                return { ...item, timeStamp: time, from: shortFrom, to: shortTo, value: value };
            })

            setTotalBalance(allBalance)
            setTrxs(filteredTimeStamp);
        } else {
            if (!!userData.payment) {
                getTrxs();
            }
        }
    }, [userData._id])

    const getTrxs = async () => {
        setLoading(true);
        setTrxLoading(true)
        const { trxs, totalLength } = await getTransactions(userData);

        const updatedUserData = {
            ...userData,
            trxs,
            trxsLength: totalLength
        };

        trxs.sort((a: any, b: any) => b.timeStamp - a.timeStamp);

        const filteredTimeStamp = trxs.map((item: any) => {
            const time = getDateFromTimeStamp(item?.timeStamp);
            const shortFrom = shortenAddress(item?.from);
            const shortTo = shortenAddress(item?.to);
            const value = formatValue(item?.value, item?.tokenSymbol?.toLowerCase());
            return { ...item, timeStamp: time, from: shortFrom, to: shortTo, value: value };
        })
        dispatch(userActions.setUserData(updatedUserData));
        setTrxs(filteredTimeStamp);
        setTrxLoading(false)

        await getTotal(updatedUserData);
    }

    const getTotal = async (data: any) => {
        try {
            const totalBalance = await getTotalBalance(data);
            const finalUserData = {
                ...data,
                balance: totalBalance,
            };

            if (totalBalance) {
                const allBalance = Object.keys(totalBalance).map((key) => ({
                    label: key as keyof typeof totalBalance,
                    value: totalBalance[key as keyof typeof totalBalance]
                }));
            
                setTotalBalance(() => allBalance);
                dispatch(userActions.setUserData(finalUserData));
            }

            setLoading(false);

        } catch (err: any) {
            if (err.response.data.msg === 'TOKEN IS INVALID') {
                navigator(configs.appConfigs.appPath.SIGNIN_PREFIX);
                openNotification('Token is invalid.')
            } else {
                openNotification(err.response.data.msg)
            }
        }
    }

    return (
        <OverviewPageUI
            totalBalance={totalBalance}
            trxs={trxs}
            loading={loading}
            trxLoading={trxLoading}
        />
    )
}   