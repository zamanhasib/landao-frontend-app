import { Table } from "antd"
import Button from "components/basic/button"
import Flex from "components/basic/flex"
import { useState } from "react"

interface ProposalTabProps {
    proposals: any
    loading: boolean
    dataLoading: boolean
    handleViewDetailProposal: any
    handleConfirmProposal: any
    handleRejectProposal: any
}

export default function ProposalTabUI({ proposals, dataLoading, handleViewDetailProposal, handleConfirmProposal, handleRejectProposal, loading }: ProposalTabProps) {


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
                    handleConfirmProposal={handleConfirmProposal}
                    handleViewDetailProposal={handleViewDetailProposal}
                    handleRejectProposal={handleRejectProposal}
                />
            ),
        }
    ];

    return (
        <>
            <Table loading={dataLoading} style={{
                width: "100%"
            }} dataSource={proposals} columns={columns} />
        </>
    )
}

interface ActionRowProps {
    handleConfirmProposal: any,
    handleViewDetailProposal: any,
    handleRejectProposal: any,
    record: any
}


export const ActionRow = ({ handleConfirmProposal, handleViewDetailProposal, handleRejectProposal, record }: ActionRowProps) => {

    const [loading, setLoading] = useState(false);

    const doVote = async (record: any) => {
        setLoading(true);
        await handleConfirmProposal(record);
        setLoading(false);
    }

    return (
        <Flex $style={{
            gap: ".5rem"
        }}>
            <Button onClick={() => handleViewDetailProposal(record)} $style={{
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
                Confirm
            </Button>
            <Button onClick={() => handleRejectProposal(record)} $style={{
                bg: "bg-2",
                kind: "radius",
                hover: "bg-hover"
            }}>
                Reject
            </Button>
        </Flex>
    )
}