import Flex from "components/basic/flex";
import Heading from "components/basic/heading";
import Icon from "components/basic/icon";
import { P, Span } from "components/basic/text";
import Card from "components/pages/card";
import NewsSidebar from "components/pages/sidebar/news";
import Slider from "react-slick";
import { Slider as ProgressSlider } from 'antd';
import Link from "components/basic/link";
import configs from "configs";
import Spinner from "components/basic/spinner";
import { Input } from "components/basic/input";

interface PayPageUIProps {
    userData: any
    tokenType: number
    activeCurrency: any
    handleBuyTokens: any
    handleAmount: any
    handleNetwork: any
    loading: boolean
    handleTokenType: any
    tokenBalance: string
    coinBalance: string
    amount: number
}

export default function PayPageUI({
    userData,
    activeCurrency,
    handleBuyTokens,
    tokenType,
    handleAmount,
    handleNetwork,
    handleTokenType,
    tokenBalance,
    coinBalance,
    amount,
    loading
}: PayPageUIProps
) {

    const settings = {
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: false,
        touchMove: true,
        draggable: true,
        responsive: [
            {
                breakpoint: 1900,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                    infinite: true,
                }
            },
            {
                breakpoint: 1520,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    infinite: true,
                }
            },
            {
                breakpoint: 1440,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                    infinite: true,
                }
            },
            {
                breakpoint: 1240,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    infinite: true,
                }
            },
            {
                breakpoint: 860,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    infinite: true,
                }
            }
        ]
    };

    return (
        <Flex $style={{
            overflow: "auto",
            p: '2rem 1rem 1rem 1rem'
        }}>
            <Flex $style={{
                fDirection: "column",
                overflow: "auto"
            }}>
                <Flex $style={{
                    fDirection: "column",
                    vAlign: "center",
                    mb: "2rem"
                }}>
                    {!!activeCurrency?.currency ? (
                        <Span>{userData.fname}'s {activeCurrency.currency} Card</Span>
                    ) : (
                        <Span>No Selected Card</Span>
                    )}
                    <Heading level={4}>{userData.fname}</Heading>
                </Flex>

                <Flex $style={{
                    mb: "3rem"
                }}>
                    <Slider {...settings}>
                        <Flex $style={{
                            p: "0 1rem 0 0"
                        }}>
                            <Card clickable currency="eth" bg="linear-gradient(134deg, #282828 11.94%, #0B0B0B 84.33%);" shape={<Icon icon="shape-2" />} />
                        </Flex>
                        <Flex $style={{
                            p: "0 1rem 0 0"
                        }}>
                            <Card clickable currency="bnb" bg="linear-gradient(134deg, #A5DB92 0%, #007C05 100%);" shape={<Icon width="100%" icon="shape-3" />} />
                        </Flex>
                        <Flex $style={{
                            p: "0 1rem 0 0"
                        }}>
                            <Card clickable currency="usdt" bg="linear-gradient(134deg, #3431C2 15.53%, #CD2525 91.74%);" shape={<Icon height="100%" icon="shape-4" />} />
                        </Flex>
                        <Flex $style={{
                            p: "0 1rem 0 0"
                        }}>
                            <Card clickable currency="busd" bg="linear-gradient(133deg, #000 3.65%, #0FB8B8 87.89%);" shape={<Icon icon="shape-5" />} />
                        </Flex>
                        <Flex $style={{
                            p: "0 1rem 0 0"
                        }}>
                            <Card clickable currency="polygon" bg="linear-gradient(160deg, #00649e 0%, #6aaea6 100%);" shape={<Icon icon="shape-5" />} />
                        </Flex>
                    </Slider>
                </Flex>
                <Flex $style={{
                    gap: "3rem",
                    hAlign: "center",
                    mb: "3rem"
                }}>
                    <Link to={configs.appConfigs.appPath.APP_PREFIX + configs.appConfigs.appPath.WITHDRAW_PREFIX}>
                        <Flex $style={{
                            fDirection: "column",
                            vAlign: "center",
                            gap: "1rem"
                        }}>
                            <Flex $style={{
                                p: "1rem",
                                background: "#4807EA",
                                radius: "20rem",
                                transition: "all 0.3s",
                                hover: "#6d33ff",
                                w: "4.5rem",
                                h: "4.5rem",
                                hAlign: "center",
                                vAlign: "center"
                            }}>
                                <Icon icon={'download'} />
                            </Flex>
                            <Span>Withdraw</Span>
                        </Flex>
                    </Link>
                    <Flex onClick={handleBuyTokens} $style={{
                        fDirection: "column",
                        vAlign: "center",
                        gap: "1rem",
                        cursor: "pointer"
                    }}>
                        <Flex $style={{
                            p: "1rem",
                            background: "#4807EA",
                            radius: "20rem",
                            hover: "#6d33ff",
                            transition: "all 0.3s",
                            w: "4.5rem",
                            h: "4.5rem",
                            hAlign: "center",
                            vAlign: "center"
                        }}>
                            {
                                loading ? <Spinner /> : <Icon icon={'dollar'} />
                            }
                        </Flex>
                        <Span>Buy Tokens</Span>
                    </Flex>
                    <Link to={configs.appConfigs.appPath.APP_PREFIX + configs.appConfigs.appPath.PAYMENT_PREFIX}>
                        <Flex $style={{
                            fDirection: "column",
                            vAlign: "center",
                            gap: "1rem"
                        }}>
                            <Flex $style={{
                                p: "1rem",
                                background: "#4807EA",
                                radius: "20rem",
                                hover: "#6d33ff",
                                transition: "all 0.3s",
                                w: "4.5rem",
                                h: "4.5rem",
                                hAlign: "center",
                                vAlign: "center"
                            }}>
                                <Icon icon={'card'} />
                            </Flex>
                            <Span>Deposit</Span>
                        </Flex>
                    </Link>
                </Flex>
                <Flex $style={{
                    hAlign: "center",
                    mb: "3rem",
                }}>

                    <Flex $style={{
                        fDirection: "column",
                        gap: "1rem",
                        maxW: "25rem",
                        w: "100vw"
                    }}>
                        {
                            (activeCurrency.type === 3 || activeCurrency.type === 4) && tokenType === 2 && <Flex $style={{
                                fDirection: "column",
                                gap: "1rem",
                            }}>
                                <Heading level={5}>NETWORK</Heading>
                                <select defaultValue={1} onChange={(e) => handleNetwork(e)}>
                                    <option value={1}>BSC</option>
                                    <option value={2}>ERC</option>
                                    <option value={3}>POLYGON</option>
                                </select>
                            </Flex>
                        }
                        {
                            (activeCurrency.type === 3 || activeCurrency.type === 4) && tokenType === 2 && <Flex $style={{
                                gap: "1rem"
                            }}>
                                <Span>Your Balance</Span>
                                <Span>:</Span>
                                <Heading level={5}>{tokenBalance}</Heading>
                            </Flex>
                        }
                        {
                            tokenType === 2 &&
                            <Flex $style={{
                                fDirection: "column",
                                gap: "1rem"
                            }}>
                                <Heading level={5}>Tokens Amount</Heading>
                                <ProgressSlider
                                    value={amount}
                                    onChange={(data) => handleAmount(data)}
                                    max={(activeCurrency.type === 3 || activeCurrency.type === 4) ?
                                        parseFloat(tokenBalance) : !!activeCurrency?.usdBalance ?
                                            parseFloat(activeCurrency.usdBalance) : 0
                                    }
                                    step={1}
                                    railStyle={{
                                        background: "#1E1E24"
                                    }} trackStyle={{
                                        background: "#15FFAB"
                                    }} />
                                <Input
                                    type="number"
                                    onChange={(e: any) => handleAmount(e.target.value)}
                                    placeholder="Token Amount"
                                    min="0"
                                    max={(activeCurrency.type === 3 || activeCurrency.type === 4) ?
                                        tokenBalance.toString() : !!activeCurrency?.usdBalance ?
                                            activeCurrency.usdBalance : '0'}
                                    value={amount.toString()} $style={{
                                        bg: "#161616",
                                        radius: "1rem"
                                    }} />
                            </Flex>
                        }
                        <select defaultValue={1} onChange={(e: any) => handleTokenType(e)}>
                            <option value={1}>Governance Token</option>
                            <option value={2}>Native Token</option>
                        </select>
                        {
                            (activeCurrency.type <= 2 || activeCurrency.type === 7) && <Flex $style={{
                                gap: "1rem"
                            }}>
                                <Span>Your Balance</Span>
                                <Span>:</Span>
                                <Heading level={5}>{coinBalance}</Heading>
                            </Flex>
                        }
                        <Flex $style={{
                            fDirection: "column",
                            gap: ".5rem"
                        }}>
                            <Flex $style={{
                                hAlign: "space-between"
                            }}>
                                <Span>Token Price</Span>
                                <Span>
                                    {
                                        tokenType === 2 ?
                                            '$1'
                                            :
                                            '60000 LNT'
                                    }
                                </Span>
                            </Flex>
                            <Flex $style={{
                                hAlign: "space-between"
                            }}>
                                <Span>Recommend Payment</Span>
                                <Span>
                                    {
                                        tokenType === 2 ?
                                            'BUSD'
                                            :
                                            'LNT'
                                    }
                                </Span>
                            </Flex>
                        </Flex>
                    </Flex>
                </Flex>
            </Flex>
            <NewsSidebar />
        </Flex>
    )
}