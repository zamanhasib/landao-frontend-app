import Flex from "components/basic/flex";
import Heading from "components/basic/heading";
import Icon from "components/basic/icon";
import { Span } from "components/basic/text";
import { FC } from "react";

interface CardProps {
    bg?: string
    shape?: any
    balance?: string
    currency?: string
    activeCard?: boolean
    clickable?: boolean
    handleActiveCard?: any
    cardAddress?: string
    appData?: any
}

const CardUI: FC<CardProps> = ({ bg, shape, balance, currency, activeCard, handleActiveCard, clickable, cardAddress, appData }) => {
    return (
        <Flex onClick={() => clickable && handleActiveCard()} $style={{
            minW: "23rem",
            p: "2rem",
            radius: "1rem",
            background: bg,
            fDirection: "column",
            gap: "3rem",
            position: "relative",
            overflow: "hidden",
            border: activeCard && appData.currency === currency?.toUpperCase() ? '2px solid #0094E7' : ''
        }}>
            <Flex $style={{
                vAlign: "center",
                hAlign: "space-between",
                w: "100%"
            }}>
                <Flex $style={{
                    fDirection: "column"
                }}>
                    <Span>Current Balance</Span>
                    <Heading level={4}>{balance}</Heading>
                </Flex>
                <Icon icon={currency || 'btc'} width="3rem" height="3rem" />
            </Flex>
            <Flex $style={{
                hAlign: "space-between"
            }}>
                <Span>Address</Span>
                <Span>{cardAddress}</Span>
            </Flex>
            <Flex $style={{
                position: "absolute",
                left: "0",
                top: "0",
                bottom: "0",
                right: "0"
            }}>
                {shape}
            </Flex>
        </Flex>
    )
}

export default CardUI;