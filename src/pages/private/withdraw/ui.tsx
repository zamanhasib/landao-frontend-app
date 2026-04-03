import Button from "components/basic/button";
import Flex from "components/basic/flex";
import Heading from "components/basic/heading";
import { Input } from "components/basic/input";
import Link from "components/basic/link";
import { P, Span } from "components/basic/text";
import NewsSidebar from "components/pages/sidebar/news";
import configs from "configs";

interface WithdrawProps {
    handleWithdraw: any
    handleAddress: any
    handleAmount: any
    handleChange: any
    handleNetwork: any
    type: number
    isLoading: boolean
    tokenBalance: string
    coinBalance: string
}

export default function WithdrawUI({ handleWithdraw, handleAddress, handleAmount, handleChange, handleNetwork, type, isLoading, tokenBalance, coinBalance }: WithdrawProps) {

    return (
        <Flex $style={{
            flex: "1",
            hAlign: "space-between",
            gap: "1rem",
            p: "2rem 1rem 1rem 1rem"
        }}>
            <Flex $style={{
                flex: "1",
                hAlign: "center"
            }}>
                <Flex $style={{
                    w: "100%",
                    hAlign: "center"
                }}>
                    <Flex $style={{
                        fDirection: "column",
                        gap: "2rem",
                        maxW: "50rem",
                        w: "100%"
                    }}>
                        <Flex $style={{
                            fDirection: "column",
                            gap:"1rem"
                        }}>
                            <Flex $style={{
                                fDirection: "column",
                            }}>
                                <Heading level={3}>Withdraw</Heading>
                            </Flex>
                            <P>
                                Warning: Governance Token holders must maintain 60000 LNT for each GT or GT will be burnt.
                            </P>
                        </Flex>
                        <Flex $style={{
                            fDirection: "column",
                            gap: "1rem"
                        }}>
                            <Flex $style={{
                                fDirection: "column",
                                gap: "1rem"
                            }}>
                                <Heading level={5}>CURRENCY</Heading>
                                <select defaultValue={0} onChange={(e) => handleChange(e)}>
                                    <option value={1} label="ETH">ETH</option>
                                    <option value={2} label="BNB">BNB</option>
                                    <option value={5} label="LNT">LNT</option>
                                    <option value={6} label="LGT">LGT</option>
                                    <option value={7} label="POLYGON">POLYGON</option>
                                    <option value={3} label="USDT">USDT</option>
                                    <option value={4} label="BUSD">BUSD</option>
                                </select>
                            </Flex>
                            {
                                (type == 3 || type == 4) && (<Flex $style={{
                                    fDirection: "column",
                                    gap: "1rem"
                                }}>
                                    <Heading level={5}>NETWORK</Heading>
                                    <select defaultValue={1} onChange={(e) => handleNetwork(e)}>
                                        <option value={1}>BSC</option>
                                        <option value={2}>ERC</option>
                                        <option value={3}>POLYGON</option>
                                    </select>
                                </Flex>)
                            }
                            {
                                (type == 3 || type == 4 || type == 5 || type == 6) && <Flex $style={{
                                    gap: "1rem"
                                }}>
                                    <Span>Your Balance</Span>
                                    <Span>:</Span>
                                    <Heading level={5}>{tokenBalance}</Heading>
                                </Flex>
                            }
                            {
                                (type <= 2 || type === 7) && <Flex $style={{
                                    gap: "1rem"
                                }}>
                                    <Span>Your Balance</Span>
                                    <Span>:</Span>
                                    <Heading level={5}>{coinBalance}</Heading>
                                </Flex>
                            }
                            <Input onChange={(e: any) => handleAddress(e)} placeholder="Enter your address" label="Address" $style={{
                                bg: "#161616",
                                radius: "1rem"
                            }} />
                            <Input onChange={(e: any) => handleAmount(e)} placeholder="Enter your amount" label="Amount" $style={{
                                bg: "#161616",
                                radius: "1rem"
                            }} />
                        </Flex>
                        <Flex $style={{
                            hAlign: "flex-end",
                            gap: "1rem"
                        }}>
                            <Link to={configs.appConfigs.appPath.APP_PREFIX}>
                                <Button $style={{
                                    bg: "bg-3",
                                    kind: "radius",
                                    hover: "bg-hover-2"
                                }}>
                                    Cancel
                                </Button>
                            </Link>
                            <Button loading={isLoading} disabled={isLoading} onClick={handleWithdraw} $style={{
                                bg: "bg-2",
                                kind: "radius",
                                hover: "bg-hover"
                            }}>Confirm</Button>
                        </Flex>
                    </Flex>
                </Flex>
            </Flex>
            <NewsSidebar />
        </Flex>
    )
}