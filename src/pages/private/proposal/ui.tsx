import Button from "components/basic/button";
import Flex from "components/basic/flex";
import Heading from "components/basic/heading";
import Icon from "components/basic/icon";
import Link from "components/basic/link";
import { Table } from "antd";
import { Span } from "components/basic/text";
import NewsSidebar from "components/pages/sidebar/news";
import configs from "configs";
import { useState } from "react";

interface ProposalPageUIProps {
    proposalList: any
    handleViewDetail: any
    voteProposal: any
    againstProposal: any
    loading: boolean
}


export default function ProposalPageUI({ proposalList, handleViewDetail, voteProposal, againstProposal, loading }: ProposalPageUIProps) {

    const columns = [
        {
            title: 'Name',
            dataIndex: 'proposalName',
            key: 'proposalName',
        },
        {
            title: 'Date',
            dataIndex: 'time',
            key: 'time',
        },
        {
            title: 'Type',
            dataIndex: 'newType',
            key: 'newType',
        },
        {
            title: 'Status',
            dataIndex: 'newStatus',
            key: 'newStatus',
        },
        {
            title: 'For',
            dataIndex: 'newVotes',
            key: 'newVotes',
        },
        {
            title: 'Against',
            dataIndex: 'newAgainsts',
            key: 'newAgainsts',
        },
        {
            title: 'Action',
            key: 'action',
            render: (_: any, record: any) => (
                <ActionRow
                    record={record}
                    handleViewDetail={handleViewDetail}
                    voteProposal={voteProposal}
                    againstProposal={againstProposal}
                />
            ),
        }
    ];

    return (
        <Flex $style={{
            flex: "1",
            hAlign: "space-between",
            gap: "1rem",
            overflow: "auto",
            p: "2rem 1rem 1rem 1rem"
        }}>
            <Flex $style={{
                fDirection: "column",
                w: "100%"
            }}>
                <Flex $style={{
                    vAlign: "center",
                    mb: "1rem",
                    hAlign: "space-between"
                }}>
                    <Flex $style={{
                        fDirection: "column"
                    }}>
                        <Heading level={3}>Proposal List</Heading>
                    </Flex>
                    <Link to={configs.appConfigs.appPath.CREATE_PREFIX}>
                        <Flex $style={{
                            gap: ".5rem",
                            vAlign: "center",
                            border: "1px solid #404040",
                            p: ".5rem 1rem",
                            radius: "10rem",
                            cursor: "pointer"
                        }}>
                            <Icon icon={'plus'} width="1.5rem" />
                            <Span>
                                Create Proposal
                            </Span>
                        </Flex>
                    </Link>
                </Flex>
                <Flex $style={{
                    w: "100%",
                    overflow: "auto"
                }}>
                    <Table loading={loading} style={{
                        width: "100%"
                    }} dataSource={proposalList} columns={columns} />
                </Flex>
            </Flex>
            <NewsSidebar />
        </Flex>

    )
}

interface ActionRowProps {
    voteProposal: any,
    againstProposal: any,
    handleViewDetail: any,
    record: any
}


export const ActionRow = ({ voteProposal, handleViewDetail, againstProposal,  record }: ActionRowProps) => {
    const [loading, setLoading] = useState(false);
    const [againstLoading, setAgainstLoading] = useState(false);

    const doVote = async (record: any) => {
        setLoading(true);
        await voteProposal(record);
        setLoading(false);
    }

    const doAgainst = async (record:any) => {
        setAgainstLoading(true);
        await againstProposal(record);
        setAgainstLoading(false);
    }

    return (
        <Flex $style={{
            gap: ".5rem"
        }}>
            <Button onClick={() => handleViewDetail(record)} $style={{
                bg: "bg-2",
                kind: "radius",
                hover: "bg-hover"
            }}>
                View Detail
            </Button>
            <Button loading={loading} onClick={() => doVote(record)} $style={{
                bg: "bg-2",
                kind: "radius",
                hover: "bg-hover"
            }}>
                For
            </Button>
            <Button loading={againstLoading} onClick={() => doAgainst(record)} $style={{
                bg: "bg-2",
                kind: "radius",
                hover: "bg-hover"
            }}>
                Against
            </Button>
        </Flex>
    )
}