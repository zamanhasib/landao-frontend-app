import { useDispatch, useSelector } from "react-redux";
import PayPageUI from "./ui";
import { openNotification } from "utils/toast.util";
import { buyLGT, buyLNT } from "apis/payment/buy";
import { useEffect, useState } from "react";
import { getBNBBalance, getBUSDBalance, getETHBalance, getPolygonBalance, getUSDTBalance } from "apis/payment/get";
import paymentApi from "apis/payment";
import configs from "configs";
import { actions as AppActions } from 'store/app.slice';
import { useNavigate } from "react-router-dom";
import { getTotalBalance } from "utils/payment.util";
import { actions as userActions } from 'store/user.slice';

export default function PayPage() {

    const userData = useSelector((state: any) => state.user.userData);
    const activeCurrency = useSelector((state: any) => state.app.activeCurrency);
    const currencyPrice = useSelector((state: any) => state.app.currencyPrice);

    const dispatch = useDispatch();
    const navigator = useNavigate();

    const [amount, setAmount] = useState(0);
    const [network, setNetwork] = useState<number>(1);
    const [tokenBalance, setTokenBalance] = useState('');
    const [coinBalance, setCoinBalance] = useState('');
    const [tokenType, setTokenType] = useState(1);
    const [lntToken, setLNTToken] = useState(0);

    const [loading, setLoading] = useState(false);
    
    useEffect(() => {
        !! userData && getLNT();
        !!!userData.balance && getTotal();

        return () => {
            dispatch(AppActions.setActiveCurrency({}))
        }
    }, [userData])


    useEffect(() => {
        getBalance(activeCurrency.type)

    }, [network, activeCurrency.type])

    const getTotal = async () => {
        try {
            const totalBalance = await getTotalBalance(userData);
            const finalUserData = {
                ...userData,
                balance: totalBalance,
            };
            dispatch(userActions.setUserData(finalUserData));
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

    const getBalance = (type: any) => {
        switch (type) {
            case 1:
                getCoinBalance(activeCurrency.type);
                break;
            case 2:
                getCoinBalance(activeCurrency.type);
                break;
            case 7:
                getCoinBalance(activeCurrency.type);
                break;
            case 3:
                getTokenBalance(activeCurrency.type);
                break;
            case 4:
                getTokenBalance(activeCurrency.type);
                break;
        }
    }

    const handleBuyTokens = async () => {
        try {
            setLoading(true);

            const lgtPrice = configs.appConfigs.LGT_PRICE;
            const coinPrice = await chooseUSDPrice();
            const realBalance = amount / parseFloat(coinPrice);

            if (tokenType === 1) {
                if (tokenType === 1 && lntToken < lgtPrice) {
                    setLoading(false);
                    return openNotification(`Need ${lgtPrice} LNT to get LGT`)
                }

                if (!userData.verified) {
                    setLoading(false);
                    return openNotification(`You need to verify your account`)
                }
                const res = await buyLGT({ userData, amount: amount, realBalance : realBalance, type: activeCurrency.type, network: network });
                openNotification(res.msg);
            }
            if (tokenType === 2) {
                if (amount < 1) {
                    setLoading(false);
                    return openNotification("Minium payment is $1")
                }

                const res = await buyLNT({ userData, amount: amount, realBalance : realBalance, type: activeCurrency.type, network: network });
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
            setLoading(false);
        }
    }

    const handleAmount = (data: number) => {
        setAmount(() => data);
        const max = (activeCurrency.type === 3 || activeCurrency.type === 4) ?
        tokenBalance.toString() : !!activeCurrency?.usdBalance ?
            activeCurrency.usdBalance : '0'
        
        if(data > parseInt(max)) {
            openNotification('Insufficient Funds');
            setAmount(0);
        }

    }

    const handleNetwork = (e: any) => {
        setNetwork(() => parseInt(e.target.value))
    }

    const handleTokenType = (e: any) => {
        setTokenType(() => parseInt(e.target.value));
    }

    const chooseUSDPrice = async () => {
        switch (activeCurrency.type) {
            case 1:
                return currencyPrice.ETH;
            case 2:
                return currencyPrice.BNB;
            case 3:
                return currencyPrice.USDT;
            case 4:
                return currencyPrice.BUSD;
            case 5:
                return currencyPrice.LNT;
            case 6:
                return currencyPrice.LGT;
            case 7:
                return currencyPrice.POLYGON;
        }
    }

    const getTokenBalance = (type: number) => {
        switch (type) {
            case 3:
                getUSDT();
                break;
            case 4:
                getBUSD();
                break;

        }
    }

    const getCoinBalance = (type: number) => {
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
        try {
            const res = await getBUSDBalance(userData, network);
            setTokenBalance(() => res.balance);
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

    const getUSDT = async () => {
        try {
            const res = await getUSDTBalance(userData, network);
            setTokenBalance(() => res.balance);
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

    const getEth = async () => {
        try {
            const res = await getETHBalance(userData);
            setCoinBalance(() => res.balance)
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

    const getBNB = async () => {
        try {
            const res = await getBNBBalance(userData);
            setCoinBalance(() => res.balance)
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

    const getPolygon = async () => {

        try {
            const res = await getPolygonBalance(userData);
            setCoinBalance(() => res.balance)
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

    const getLNT = async () => {
        try {
            const res = await paymentApi.get.getLNTBalance(userData);
            setLNTToken(() => res.balance)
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
        <PayPageUI
            coinBalance={coinBalance}
            tokenBalance={tokenBalance}
            handleNetwork={handleNetwork}
            handleAmount={handleAmount}
            handleBuyTokens={handleBuyTokens}
            activeCurrency={activeCurrency}
            userData={userData}
            tokenType={tokenType}
            loading={loading}
            amount={amount}
            handleTokenType={handleTokenType}
        />
    )
}