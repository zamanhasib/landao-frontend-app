import { Table } from "antd";
import Button from "components/basic/button";
import Flex from "components/basic/flex";
import Heading from "components/basic/heading";
import Image from "components/basic/image";
import Link from "components/basic/link";
import { P, Span } from "components/basic/text";
import NewsSidebar from "components/pages/sidebar/news";
import configs from "configs";

interface ProfilePageProps {
    userData: any
    trxs: any
    loading: boolean
}

export default function ProfilePageUI({ userData, trxs, loading }: ProfilePageProps) {

    const columns = [
        {
            title: 'Date',
            dataIndex: 'timeStamp',
            key: 'timeStamp',
        },
        {
            title: 'From',
            dataIndex: 'from',
            key: 'from',
        },
        {
            title: 'To',
            dataIndex: 'to',
            key: 'to',
        },
        {
            title: 'Value',
            dataIndex: 'value',
            key: 'value',
        },
        {
            title: 'Token',
            dataIndex: 'tokenSymbol',
            key: 'tokenSymbol',
        },
    ];

    return (
        <Flex $style={{
            fDirection: "column",
            w: "100%",
            gap: "2rem",
            overflow: "auto"
        }}>
            <Flex $style={{
                background: "#0F0F13",
                minH: "15rem"
            }}>
            </Flex>
            <Flex $style={{
                fDirection: "column",
                p: "1rem"
            }}>
                <Flex $style={{
                    gap: "1rem",
                    vAlign: "center",
                    hAlign: "space-between",
                    transform: "translateY(-50%)",
                    queries: {
                        1050: {
                            fDirection: "column",
                            vAlign: "center",
                            hAlign: "center"
                        }
                    }
                }}>
                    <Flex $style={{
                        gap: '1rem',
                        vAlign: "center",
                        queries: {
                            1050: {
                                order: "2"
                            }
                        }
                    }}>
                        <Flex $style={{
                            fDirection: "column",
                            vAlign: "center"
                        }}>
                            <Heading level={5}>{userData?.balance?.LNT ? userData?.balance?.LNT : 0}</Heading>
                            <Span>NATIVE TOKEN</Span>
                        </Flex>
                        <Span>
                            |
                        </Span>
                        <Flex $style={{
                            fDirection: "column",
                            vAlign: "center"
                        }}>
                            <Heading level={5}>{trxs?.length ? trxs?.length : 0}</Heading>
                            <Span>TRANSACTION</Span>
                        </Flex>
                        <Span>
                            |
                        </Span>
                        <Flex $style={{
                            fDirection: "column",
                            vAlign: "center"
                        }}>
                            <Heading level={5}>{userData?.balance?.LGT ? userData?.balance?.LGT : 0}</Heading>
                            <Span>GOVERNANCE TOKEN</Span>
                        </Flex>
                    </Flex>
                    <Flex $style={{
                        fDirection: "column",
                        vAlign: "center",
                        gap: "1rem",
                        queries: {
                            1050: {
                                order: "1"
                            }
                        }
                    }}>
                        <Flex $style={{
                            radius: "10rem",
                            overflow: "hidden",
                            border: "3px solid #1DAEFF",
                            transform: "translateY(-1rem)",
                            w: "10rem",
                            h: "10rem"
                        }}>
                            <Image src={`/profile/${userData?.image}.jpg`} />
                        </Flex>
                        <Flex $style={{
                            gap: ".5rem",
                            fDirection: "column",
                            vAlign: "center"
                        }}>
                            <Heading level={5} $style={{
                                align: "center"
                            }}>{userData.fname}</Heading>
                            <Span>
                                {userData.job}
                            </Span>
                        </Flex>
                    </Flex>
                    <Flex $style={{
                        queries: {
                            1050: {
                                order: "3"
                            }
                        }
                    }}>
                        <P $style={{
                            maxW: "25rem",
                            minW: "25rem",
                            queries: {
                                1050: {
                                    align: "center"
                                }
                            }
                        }}>
                            {userData.bio}
                        </P>
                    </Flex>
                </Flex>
                <Flex $style={{
                    gap: "1rem",
                    vAlign: "center",
                    hAlign: "center",
                    transform: "translateY(-100%)",
                    fWrap: "wrap"
                }}>
                    <Link to={configs.appConfigs.appPath.APP_PREFIX + configs.appConfigs.appPath.PASSPORT_PREFIX}>
                        <Button $style={{
                            bg: "bg-2",
                            kind: "radius",
                            hover: "bg-hover"
                        }}>
                            Verify
                        </Button>
                    </Link>
                    <Link to={configs.appConfigs.appPath.APP_PREFIX + configs.appConfigs.appPath.PAYMENT_PREFIX}>
                        <Button $style={{
                            bg: "bg-2",
                            kind: "radius",
                            hover: "bg-hover"
                        }}>
                            Deposit
                        </Button>
                    </Link>
                    <Link to={configs.appConfigs.appPath.APP_PREFIX + configs.appConfigs.appPath.WITHDRAW_PREFIX}>
                        <Button $style={{
                            bg: "bg-2",
                            kind: "radius",
                            hover: "bg-hover"
                        }}>
                            Withdraw
                        </Button>
                    </Link>
                </Flex>
                <Flex $style={{
                    fDirection: "column",
                    flex: "1",
                    p: "1rem",
                    gap: "1rem",
                    overflow: "auto"
                }}>
                    <Heading level={4}>
                        Last Transaction
                    </Heading>
                    <Table loading={loading} dataSource={trxs} columns={columns} />
                </Flex>
            </Flex>
            <NewsSidebar />
        </Flex>
    )
}