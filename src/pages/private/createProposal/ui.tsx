import Button from "components/basic/button";
import Flex from "components/basic/flex";
import Heading from "components/basic/heading";
import { Input, Textarea } from "components/basic/input";
import { InputLabel } from "components/basic/input/style";
import Link from "components/basic/link";
import { Span } from "components/basic/text";
import NewsSidebar from "components/pages/sidebar/news";
import { ImageUploader } from "components/pages/uploader";
import configs from "configs";

interface CreateProposalPageUIProps {
    handleProposalName: any
    handleProposalDescription: any
    handleProposalImage: any
    handleProposalType: any
    handleConfirm: any
    isLoading: boolean
}

export default function CreateProposalPageUI({ handleProposalDescription, handleProposalImage, handleProposalName, handleProposalType, handleConfirm, isLoading }: CreateProposalPageUIProps) {
    return (
        <Flex $style={{
            flex: "1",
            hAlign: "space-between",
            gap: "1rem",
            p:"2rem 1rem 1rem 1rem"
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
                            <Flex $style={{
                                gap: ".5rem"
                            }}>
                                <Span>Pages</Span>
                                <Span>/</Span>
                                <Span>Proposal</Span>
                            </Flex>
                            <Heading level={3}>Create Proposal</Heading>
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
                                <Input onChange={(e: any) => handleProposalName(e)} $style={{
                                    bg: "#161616",
                                    color: "white",
                                    radius: "1rem"
                                }} placeholder="Enter your proposal name" label="Proposal NAME" />
                            </Flex>
                            <Flex $style={{
                                fDirection: "column"
                            }}>
                                <InputLabel>Proposal Type</InputLabel>
                                <select onChange={(e:any) => handleProposalType(e)}>
                                    <option value={1}>Governance Proposal</option>
                                    <option value={2}>Native Token Proposal</option>
                                </select>
                            </Flex>
                            <Textarea onChange={(e: any) => handleProposalDescription(e)} label="Description" $style={{
                                bg: "#161616",
                                radius: "1rem"
                            }} />
                            <ImageUploader label="Upload Image" onUpload={handleProposalImage} />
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
                            <Button loading={isLoading} onClick={handleConfirm} $style={{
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