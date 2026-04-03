import { useEffect, useState } from "react";
import Card from "./card";
import { useSelector } from "react-redux";

interface CCardProps {
    symbol: string
}

export default function CCard({ symbol }: CCardProps) {

    const [coinPrice, setCoinPrice] = useState(0);
    const [loading, setLoading] = useState(true);
    const currencyPrice = useSelector((state: any) => state.app.currencyPrice);

    useEffect(() => {
        setLoading(true);
        currencyPrice[symbol.toUpperCase()] && getPrice();
    }, [currencyPrice])

    const getPrice = async () => {
        await setCoinPrice(currencyPrice[symbol.toUpperCase()]);
        setLoading(false);
    }

    return (
        <Card
            price={coinPrice}
            symbol={symbol}
            loading={loading}
        />
    )
}