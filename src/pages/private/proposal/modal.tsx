import Modal from "antd/es/modal/Modal";
import { P, Span } from "components/basic/text";
import Image from "components/basic/image";
import Flex from "components/basic/flex";

interface ProposalDetailModalProps {
    modalOpen: boolean,
    setModalOpen: any,
    currentProposal: any
}

export default function ProposalDetailModal({ modalOpen, setModalOpen, currentProposal }: ProposalDetailModalProps) {

    return (
        <Modal
            title="Proposal Details"
            open={modalOpen}
            onOk={() => setModalOpen(false)}
            onCancel={() => setModalOpen(false)}
            style={{
                maxWidth: "40rem"
            }}
        >
            <Flex $style={{
                fDirection: "column",
                hAlign: "flex-start",
                gap: "1rem"
            }}>
                {
                    currentProposal ? <Image src={'/proposal/' + currentProposal['proposalImage']} /> : ''
                }
                <Flex $style={{
                    fDirection: "column",
                    gap: ".5rem"
                }}>
                    <Flex $style={{
                        hAlign: "space-between"
                    }}>
                        <Span $style={{
                            color: "color"
                        }}>Proposal Name : </Span>
                        <Span $style={{
                            color: "color"
                        }}>{currentProposal && currentProposal['proposalName']}</Span>
                    </Flex>
                    <Flex $style={{
                        hAlign: "space-between"
                    }}>
                        <Span $style={{
                            color: "color"
                        }}>Proposal Type : </Span>
                        <Span $style={{
                            color: "color"
                        }}>{currentProposal && currentProposal['proposalName'] === "1" ? "Governance Proposal" : "Native Token Proposal"}</Span>
                    </Flex>
                    <Flex $style={{
                        hAlign: "space-between"
                    }}>
                        <Span $style={{
                            color: "color"
                        }}>Create Time : </Span>
                        <Span $style={{
                            color: "color"
                        }}>{currentProposal && currentProposal['time']}</Span>
                    </Flex>
                </Flex>
                <Flex $style={{
                    fDirection: "column",
                    gap: ".5rem"
                }}>
                    <Span $style={{
                        color: "color"
                    }}>
                        Proposal Description
                    </Span>
                    <P $style={{
                        color: "color"
                    }}>
                        {currentProposal && currentProposal['proposalDescription']}
                    </P>
                </Flex>
            </Flex>
        </Modal>
    )
}