import Modal from "antd/es/modal/Modal";
import { P, Span } from "components/basic/text";
import Image from "components/basic/image";
import Flex from "components/basic/flex";
import Button from "components/basic/button";

interface ProposalDetailModalProps {
    modalOpenProposal: boolean,
    setModalOpenProposal: any,
    currentProposal: any
}

export default function ProposalDetailModal({ modalOpenProposal, setModalOpenProposal, currentProposal }: ProposalDetailModalProps) {
    return (
        <Modal
            title="Proposal Details"
            open={modalOpenProposal}
            onOk={() => setModalOpenProposal(false)}
            onCancel={() => setModalOpenProposal(false)}
            style={{
                maxWidth: "40rem"
            }}
            footer={
                <Flex $style={{
                    p: "1rem 0",
                    gap: ".5rem",
                    hAlign: "flex-end"
                }}>
                    <Button onClick={() => setModalOpenProposal(false)} $style={{
                        bg: "bg-2",
                        kind: "radius",
                        hover: "bg-hover",
                        color: "color"
                    }}>
                        Ok
                    </Button>
                    <Button onClick={() => setModalOpenProposal(false)} $style={{
                        bg: "bg-2",
                        kind: "radius",
                        hover: "bg-hover",
                        color: "color"
                    }}>
                        Cancel
                    </Button>
                </Flex>
            }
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