import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import WithdrawUI from "./ui";
import paymentApi from "apis/payment";
import { openNotification } from "utils/toast.util";
import { getBNBBalance, getBUSDBalance, getETHBalance, getLGTBalance, getLNTBalance, getPolygonBalance, getUSDTBalance } from "apis/payment/get";
import { useNavigate } from "react-router-dom";
import configs from "configs";

export default function WithdrawPage() {

    const userData = useSelector((state: any) => state.user.userData);

    const [address, setAddress] = useState('');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState<number>(1);
    const [loading, setLoading] = useState(false);
    const [network, setNetwork] = useState<number>(1);
    const [tokenBalance, setTokenBalance] = useState('');
    const [coinBalance, setCoinBalance] = useState('');
    const navigator = useNavigate();

    useEffect(() => {
        if (type == 3 || type == 4 || type == 5 || type == 6) {
            getTokenBalance(type)
        } else {
            getCoinPrice(type);
        }
    }, [network, type])

    const handleWithdraw = async () => {
        try {
            setLoading(true);

            if (type === 1 || type === 2 || type === 7) {
                const res = await paymentApi.send.sendCoin({ userData, address, amount, type });
                openNotification(res.msg);

            } else {
                const res = await paymentApi.send.sendToken({ userData, address, amount, network, type: type });
                openNotification(res.msg);
            }
            setLoading(false);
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

    const handleAddress = (e: any) => {
        setAddress(() => e.target.value);
    }

    const handleAmount = (e: any) => {
        setAmount(() => e.target.value);
    }


    const handleChange = (e: any) => {
        setType(() => parseInt(e.target.value));
    }

    const handleNetwork = (e: any) => {
        setNetwork(() => parseInt(e.target.value))
    }

    const getTokenBalance = (type: number) => {
        switch (type) {
            case 3:
                getUSDT();
                break;
            case 4:
                getBUSD();
                break;
            case 5:
                getLNT();
                break;
            case 6:
                getLGT();
                break;

        }
    }

    const getCoinPrice = (type: number) => {
        switch (type) {
            case 1:
                getEth();
                break;
            case 2:
                getBNB();
                break;
            case 7:
                getPolygon();
                break;

        }
    }


    const getBUSD = async () => {
        const res = await getBUSDBalance(userData, network);
        setTokenBalance(() => res.balance);
    }

    const getUSDT = async () => {
        const res = await getUSDTBalance(userData, network);
        setTokenBalance(() => res.balance);
    }

    const getEth = async () => {
        const res = await getETHBalance(userData);
        setCoinBalance(() => res.balance)
    }

    const getBNB = async () => {
        const res = await getBNBBalance(userData);
        setCoinBalance(() => res.balance)
    }

    const getPolygon = async () => {
        const res = await getPolygonBalance(userData);
        setCoinBalance(() => res.balance)
    }

    const getLGT = async () => {
        const res = await getLGTBalance(userData);
        setTokenBalance(() => res.balance);
    }

    const getLNT = async () => {
        const res = await getLNTBalance(userData);
        setTokenBalance(() => res.balance);
    }

    return (
        <WithdrawUI
            handleNetwork={handleNetwork}
            type={type}
            isLoading={loading}
            handleChange={handleChange}
            handleWithdraw={handleWithdraw}
            handleAddress={handleAddress}
            handleAmount={handleAmount}
            tokenBalance={tokenBalance}
            coinBalance={coinBalance}
        />
    )
}