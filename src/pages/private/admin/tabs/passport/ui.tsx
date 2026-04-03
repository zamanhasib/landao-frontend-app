import { Table } from "antd"
import Button from "components/basic/button";
import Flex from "components/basic/flex";
import { useState } from "react";

interface PassportTabProps {
    passports: any
    loading: boolean
    dataLoading: boolean
    deleteLoading: boolean
    handleViewDetailPassport: any
    handleConfirmPassport: any
    handleDeletePassport: any
    handleConfirmUS: any
}

export default function PassportTabUI({ passports, dataLoading, handleViewDetailPassport, handleConfirmPassport ,handleDeletePassport, loading, deleteLoading, handleConfirmUS }: PassportTabProps) {


    const columns = [
        {
            title: 'Name',
            dataIndex: 'fullName',
            key: 'fullName',
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
        },
        {
            title: 'Status',
            dataIndex: 'newStatus',
            key: 'newStatus',
        },
        {
            title: 'Action',
            key: 'action',
            render: (_: any, record: any) => (
                <ActionRow
                    record={record}
                    handleConfirmPassport={handleConfirmPassport}
                    handleDeletePassport={handleDeletePassport}
                    handleViewDetailPassport={handleViewDetailPassport}
                    handleConfirmUS={handleConfirmUS}
                />
            ),
        }
    ];

    return (
        <Table loading={dataLoading} style={{
            width: "100%"
        }} dataSource={passports} columns={columns} />
    )
}


interface ActionRowProps {
    handleViewDetailPassport: any,
    handleConfirmPassport: any,
    handleDeletePassport: any,
    handleConfirmUS: any,
    record: any
}



export const ActionRow = ({ handleViewDetailPassport, handleConfirmPassport, handleDeletePassport, record, handleConfirmUS }: ActionRowProps) => {

    const [loading, setLoading] = useState(false);
    const [usLoading, setUSLoading] = useState(false);

    const doVote = async (record: any) => {
        setLoading(true);
        await handleConfirmPassport(record);
        setLoading(false);
    }

    const confirmUS = async (record:any) => {
        setUSLoading(true);
        await handleConfirmUS(record);
        setUSLoading(false);
    }

    return (
        <Flex $style={{
            gap: ".5rem"
        }}>
            <Button onClick={() => handleViewDetailPassport(record)} $style={{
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
            <Button loading={usLoading} onClick={() => confirmUS(record)}  $style={{
                bg: "bg-2",
                kind: "radius",
                hover: "bg-hover"
            }}>
                Confirm (US)
            </Button>
            <Button onClick={() => handleDeletePassport(record)} $style={{
                bg: "bg-2",
                kind: "radius",
                hover: "bg-hover"
            }}>
                Reject
            </Button>
        </Flex>
    )
}