import { FC, useEffect, useState } from "react";
import CardUI from "./ui";
import { useDispatch, useSelector } from "react-redux";
import { shortenAddress } from "utils/payment.util";
import { actions as appActions } from 'store/app.slice';

interface CardProps {
    bg?: string
    shape?: any
    currency?: string
    clickable?: boolean
}

const Card: FC<CardProps> = ({ bg, shape, currency, clickable }) => {

    const userData = useSelector((state: any) => state.user.userData);
    const appData = useSelector((state: any) => state.app.activeCurrency);
    const currencyPrice = useSelector((state: any) => state.app.currencyPrice);

    const [cardBalance, setCardBalance] = useState('0');
    const [cardAddress, setCardAddress] = useState('');
    const [activeCard, setActiveCard] = useState(false);
    const [usdBalance, setUsdBalance] = useState(0);
    const [currencyIndex, setCurrencyIndex] = useState(0);
    const dispatch = useDispatch();

    useEffect(() => {
        !!userData.payment && handleAddress();
    }, [])

    useEffect(() => {
        !!userData.balance && setCardBalance(userData.balance[currency?.toUpperCase() || 'ETH']);

    }, [userData.balance])

    useEffect(() => {
        getBalance();
    }, [currencyPrice])

    const getBalance = async () => {
        switch (currency) {
            case 'btc':
                break;
            case 'eth':
                setCurrencyIndex(() => 1);
                setUsdBalance(currencyPrice.ETH);
                break;
            case 'bnb':
                setCurrencyIndex(() => 2);
                setUsdBalance(currencyPrice.BNB);
                break;
            case 'polygon':
                setCurrencyIndex(() => 7);
                setUsdBalance(currencyPrice.POLYGON);
                break;
            case 'usdt':
                setCurrencyIndex(() => 3);
                setUsdBalance(currencyPrice.USDT);
                break;
            case 'busd':
                setCurrencyIndex(() => 4);
                setUsdBalance(currencyPrice.BUSD);
                break;
            case 'lnt':
                setCurrencyIndex(() => 5);
                setUsdBalance(currencyPrice.LNT);
                break;
            case 'lgt':
                setCurrencyIndex(() => 6);
                setUsdBalance(currencyPrice.LGT);
                break;
            default:
                return;
        }
    }

    const handleActiveCard = () => {
        setActiveCard(() => !activeCard)
        if (!activeCard) {
            dispatch(appActions.setActiveCurrency({
                currency: currency?.toUpperCase(),
                balance: cardBalance,
                address: cardAddress,
                usdBalance: (usdBalance * parseFloat(cardBalance)),
                type: currencyIndex
            }))
        } else {
            dispatch(appActions.setActiveCurrency({

            }))
        }
    }

    const handleAddress = async () => {
        const btcAddress = shortenAddress(userData.payment.btcWallet.address) || '';
        const ethAddress = shortenAddress(userData.payment.ethWallet.address) || '';
        switch (currency) {
            case 'btc':
                setCardAddress(btcAddress)
                break;
            case 'eth':
                setCardAddress(ethAddress)
                break;
            case 'usdt':
                setCardAddress(ethAddress)
                break;
            case 'busd':
                setCardAddress(ethAddress)
                break;
            case 'bnb':
                setCardAddress(ethAddress)
                break;
            case 'lgt':
                setCardAddress(ethAddress)
                break;
            case 'lnt':
                setCardAddress(ethAddress)
                break;
            case 'polygon':
                setCardAddress(ethAddress)
                break;
            default:
                return;
        }
    }

    return (
        <CardUI
            appData={appData}
            cardAddress={cardAddress}
            currency={currency}
            bg={bg} shape={shape}
            balance={cardBalance}
            clickable={clickable}
            activeCard={clickable ? activeCard : false}
            handleActiveCard={handleActiveCard}
        />
    )
}

export default Card;