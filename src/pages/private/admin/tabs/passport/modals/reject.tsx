import Modal from "antd/es/modal/Modal";
import Button from "components/basic/button";
import Flex from "components/basic/flex";
import { Input, Textarea } from "components/basic/input";

interface RejectModalProps {
    modalOpen: boolean
    rejectLoading: boolean
    setModalOpen: (modalOpenPassport: boolean) => void
    handleRejectReason: any
    confirmDeletePassport: any
}

export default function RejectModal({ modalOpen, rejectLoading, setModalOpen, handleRejectReason, confirmDeletePassport }: RejectModalProps) {
    return (
        <Modal
            title="Proposal Reject"
            open={modalOpen}
            onCancel={() => setModalOpen(false)}
            footer={
                <Flex $style={{
                    p:"1rem 0",
                    gap:".5rem",
                    hAlign:"flex-end"
                }}>
                    <Button loading={rejectLoading} onClick={confirmDeletePassport} $style={{
                        bg: "bg-2",
                        kind: "radius",
                        hover: "bg-hover",
                        color:"color"
                    }}>
                        Reject
                    </Button>
                    <Button onClick={() => setModalOpen(false)} $style={{
                        bg: "bg-2",
                        kind: "radius",
                        hover: "bg-hover",
                        color:"color"
                    }}>
                        Cancel
                    </Button>
                </Flex>
            }

            style={{
                maxWidth: "40rem"
            }}
        >
            <Textarea $style={{
                bg: "#0E0E0E",
                color: "white",
                radius: "1rem"
            }} placeholder="Enter your reject reason" onChange={(e: any) => handleRejectReason(e)} />
        </Modal>
    )
}