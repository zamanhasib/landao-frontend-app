import { Skeleton } from "antd";
import SkeletonAvatar from "antd/es/skeleton/Avatar";
import Flex from "components/basic/flex";
import Heading from "components/basic/heading";
import Icon from "components/basic/icon";
import { Span } from "components/basic/text";

interface CardProps {
    price?: number,
    symbol?: string
    loading?: boolean
}

export default function Card({ price, symbol, loading }: CardProps) {
    return (
        <Flex $style={{
            w: "100%"
        }}>
            <Flex $style={{
                background: "#0F0F13",
                p: "1rem",
                radius: "1rem",
                gap: "1rem",
                flex: "1",
                hAlign: "center",
                vAlign: "center"
            }}>
                {
                    loading
                        ?
                        <SkeletonAvatar style={{
                            backgroundColor: "#424242",
                            width: "2.5rem",
                            height: "2.5rem"
                        }} active />
                        :
                        <Icon icon={symbol || 'btc'} width="2.5rem" />
                }
                <Flex $style={{
                    fDirection: "column",
                    w: "100%",
                    hAlign: "center"
                }}>
                    {
                        loading
                            ?
                            <Skeleton style={{
                                marginBottom: ".3rem"
                            }} title={false} paragraph={{
                                rows: 1,
                            }} active />
                            :
                            <Heading level={4}>${price}</Heading>
                    }
                    {
                        loading
                            ?
                            <Skeleton style={{
                                width: "40%"
                            }} title={false} paragraph={{
                                rows: 1,
                            }} active />
                            :
                            <Span>{symbol?.toUpperCase()}</Span>
                    }
                </Flex>
            </Flex>
        </Flex>
    )
}