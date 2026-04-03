import Button from "components/basic/button";
import Flex from "components/basic/flex";
import Heading from "components/basic/heading";
import { Span } from "components/basic/text";
import NewsSidebar from "components/pages/sidebar/news";
import configs from "configs";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import copy from 'clipboard-copy';
import { Tooltip } from "antd";

export default function PaymentPage() {

    const userData = useSelector((state: any) => state.user.userData);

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
                            fDirection: "column"
                        }}>
                            <Heading level={3}>Deposit</Heading>
                        </Flex>
                        <Flex $style={{
                            fDirection: "column",
                            gap: "1rem"
                        }}>
                            <Flex $style={{
                                fDirection: "column",
                                gap: "1rem"
                            }}>
                                <Heading level={5}>LGT</Heading>
                                <Flex $style={{
                                    background: "#161616",
                                    radius: "1rem",
                                    p: "1.5rem",
                                    hAlign: "space-between"
                                }}>
                                    <Span>{userData.payment.ethWallet.address}</Span>
                                    <Flex $style={{
                                        cursor: "pointer"
                                    }}>
                                        <Tooltip title="Copied" trigger='click'>
                                            <Span onClick={() => copy(userData.payment.ethWallet.address)}>Copy</Span>
                                        </Tooltip>
                                    </Flex>
                                </Flex>
                            </Flex>
                            <Flex $style={{
                                fDirection: "column",
                                gap: "1rem"
                            }}>
                                <Heading level={5}>LNT</Heading>
                                <Flex $style={{
                                    background: "#161616",
                                    radius: "1rem",
                                    p: "1.5rem",
                                    hAlign: "space-between"
                                }}>
                                    <Span>{userData.payment.ethWallet.address}</Span>
                                    <Flex $style={{
                                        cursor: "pointer"
                                    }}>
                                        <Tooltip title="Copied" trigger='click'>
                                            <Span onClick={() => copy(userData.payment.ethWallet.address)}>Copy</Span>
                                        </Tooltip>
                                    </Flex>
                                </Flex>
                            </Flex>
                            <Flex $style={{
                                fDirection: "column",
                                gap: "1rem"
                            }}>
                                <Heading level={5}>ETHEREUM</Heading>
                                <Flex $style={{
                                    background: "#161616",
                                    radius: "1rem",
                                    p: "1.5rem",
                                    hAlign: "space-between"
                                }}>
                                    <Span>{userData.payment.ethWallet.address}</Span>
                                    <Flex $style={{
                                        cursor: "pointer"
                                    }}>
                                        <Tooltip title="Copied" trigger='click'>
                                            <Span onClick={() => copy(userData.payment.ethWallet.address)}>Copy</Span>
                                        </Tooltip>
                                    </Flex>
                                </Flex>
                            </Flex>
                            <Flex $style={{
                                fDirection: "column",
                                gap: "1rem"
                            }}>
                                <Heading level={5}>BNB</Heading>
                                <Flex $style={{
                                    background: "#161616",
                                    radius: "1rem",
                                    p: "1.5rem",
                                    hAlign: "space-between"
                                }}>
                                    <Span>{userData.payment.ethWallet.address}</Span>
                                    <Flex $style={{
                                        cursor: "pointer"
                                    }}>
                                        <Tooltip title="Copied" trigger='click'>
                                            <Span onClick={() => copy(userData.payment.ethWallet.address)}>Copy</Span>
                                        </Tooltip>
                                    </Flex>
                                </Flex>
                            </Flex>
                            <Flex $style={{
                                fDirection: "column",
                                gap: "1rem"
                            }}>
                                <Heading level={5}>POLYGON</Heading>
                                <Flex $style={{
                                    background: "#161616",
                                    radius: "1rem",
                                    p: "1.5rem",
                                    hAlign: "space-between"
                                }}>
                                    <Span>{userData.payment.ethWallet.address}</Span>
                                    <Flex $style={{
                                        cursor: "pointer"
                                    }}>
                                        <Tooltip title="Copied" trigger='click'>
                                            <Span onClick={() => copy(userData.payment.ethWallet.address)}>Copy</Span>
                                        </Tooltip>
                                    </Flex>
                                </Flex>
                            </Flex>
                            <Flex $style={{
                                fDirection: "column",
                                gap: "1rem"
                            }}>
                                <Heading level={5}>USDT</Heading>
                                <Flex $style={{
                                    background: "#161616",
                                    radius: "1rem",
                                    p: "1.5rem",
                                    hAlign: "space-between"
                                }}>
                                    <Span>{userData.payment.ethWallet.address}</Span>
                                    <Flex $style={{
                                        cursor: "pointer"
                                    }}>
                                        <Tooltip title="Copied" trigger='click'>
                                            <Span onClick={() => copy(userData.payment.ethWallet.address)}>Copy</Span>
                                        </Tooltip>
                                    </Flex>
                                </Flex>
                            </Flex>
                            <Flex $style={{
                                fDirection: "column",
                                gap: "1rem"
                            }}>
                                <Heading level={5}>BUSD</Heading>
                                <Flex $style={{
                                    background: "#161616",
                                    radius: "1rem",
                                    p: "1.5rem",
                                    hAlign: "space-between"
                                }}>
                                    <Span>{userData.payment.ethWallet.address}</Span>
                                    <Flex $style={{
                                        cursor: "pointer"
                                    }}>
                                        <Tooltip title="Copied" trigger='click'>
                                            <Span onClick={() => copy(userData.payment.ethWallet.address)}>Copy</Span>
                                        </Tooltip>
                                    </Flex>
                                </Flex>
                            </Flex>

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
                            <Button $style={{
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