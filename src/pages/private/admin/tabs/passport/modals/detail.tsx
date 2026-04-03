import Modal from "antd/es/modal/Modal";
import { P, Span } from "components/basic/text";
import Image from "components/basic/image";
import Flex from "components/basic/flex";
import Button from "components/basic/button";

interface PassportDetailModalProps {
    modalOpenPassport: boolean
    setModalOpenPassport: (modalOpenPassport: boolean) => void
    currentPassport: any
}

export default function PassportDetailModal({ modalOpenPassport, setModalOpenPassport, currentPassport }: PassportDetailModalProps) {
    return (
        <Modal
            title="Passport Details"
            open={modalOpenPassport}
            onOk={() => setModalOpenPassport(false)}
            onCancel={() => setModalOpenPassport(false)}
            style={{
                maxWidth: "40rem"
            }}
            footer={
                <Flex $style={{
                    p: "1rem 0",
                    gap: ".5rem",
                    hAlign: "flex-end"
                }}>
                    <Button onClick={() => setModalOpenPassport(false)} $style={{
                        bg: "bg-2",
                        kind: "radius",
                        hover: "bg-hover",
                        color: "color"
                    }}>
                        Ok
                    </Button>
                    <Button onClick={() => setModalOpenPassport(false)} $style={{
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
                    currentPassport ?
                        <Flex $style={{
                            gap: "1rem"
                        }}>
                            <Image src={'/passport/' + currentPassport['front']} />
                            <Image src={'/passport/' + currentPassport['back']} />
                        </Flex>
                        :
                        ''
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
                        }}>Full Name : </Span>
                        <Span $style={{
                            color: "color"
                        }}>{currentPassport && currentPassport['fullName']}</Span>
                    </Flex>
                    <Flex $style={{
                        hAlign: "space-between"
                    }}>
                        <Span $style={{
                            color: "color"
                        }}>Email : </Span>
                        <Span $style={{
                            color: "color"
                        }}>{currentPassport && currentPassport['userEmail']}</Span>
                    </Flex>
                </Flex>
                <Flex $style={{
                    fDirection: "column",
                    gap: ".5rem"
                }}>
                    <Span $style={{
                        color: "color"
                    }}>
                        Description
                    </Span>
                    <P $style={{
                        color: "color"
                    }}>
                        {currentPassport && currentPassport['description']}
                    </P>
                </Flex>
            </Flex>
        </Modal>
    )
}