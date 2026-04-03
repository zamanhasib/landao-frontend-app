import Button from "components/basic/button";
import Flex from "components/basic/flex";
import Heading from "components/basic/heading";
import { Input, Textarea } from "components/basic/input";
import Link from "components/basic/link";
import { Span } from "components/basic/text";
import NewsSidebar from "components/pages/sidebar/news";
import { ImageUploader } from "components/pages/uploader";
import configs from "configs";

interface VerifyPageUIProps {
    handleFullName: any
    handleEmail: any
    handleDescription: any
    handleFront: any
    handleBack: any
    handleConfirm: any
    isLoading: boolean
}

export default function VerifyPageUI({ handleBack, handleDescription, handleEmail, handleFront, handleFullName, handleConfirm, isLoading }: VerifyPageUIProps) {
    return (
        <Flex $style={{
            flex: "1",
            hAlign: "space-between",
            gap: "1rem",
            p:"2rem 1rem 1rem 1rem"
        }}>
            <Flex $style={{
                flex: "1",
                hAlign: "center",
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
                            gap: ".5rem"
                        }}>
                            <Heading level={3}>Verify your account</Heading>
                            <Span>You can verify with passport and drive license</Span>
                        </Flex>
                        <Flex $style={{
                            fDirection: "column",
                            gap: "1rem"
                        }}>
                            <Flex $style={{
                                gap: "2rem",
                                queries: {
                                    620: {
                                        fDirection: "column"
                                    }
                                }
                            }}>
                                <Input onChange={(e: any) => handleFullName(e)} $style={{
                                    bg: "#161616",
                                    color: "white",
                                    radius: "1rem"
                                }} placeholder="John Wick" label="Full name" />
                                <Input onChange={(e: any) => handleEmail(e)} $style={{
                                    bg: "#161616",
                                    color: "white",
                                    radius: "1rem"
                                }} placeholder="tempuser@landao.com" label="Email" />
                            </Flex>
                            <Textarea onChange={(e: any) => handleDescription(e)} placeholder="Reverify Passport, Passport Verify to get Governance Token etc" label="Description" $style={{
                                bg: "#161616",
                                radius: "1rem"
                            }} />
                            <Flex $style={{
                                gap: "1rem"
                            }}>
                                <ImageUploader onUpload={handleFront} label="Add Front" />
                                <ImageUploader onUpload={handleBack} label="Add Back" />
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
                                    hover:"bg-hover-2"
                                }}>
                                    Cancel
                                </Button>
                            </Link>
                            <Button loading={isLoading} onClick={(e: any) => handleConfirm(e)} $style={{
                                bg: "bg-2",
                                kind: "radius",
                                hover:"bg-hover"
                            }}>Confirm</Button>
                        </Flex>
                    </Flex>
                </Flex>
            </Flex>
            <NewsSidebar />
        </Flex>
    )
}