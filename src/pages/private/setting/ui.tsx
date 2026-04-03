import Button from "components/basic/button";
import Flex from "components/basic/flex";
import Heading from "components/basic/heading";
import { Input, Textarea } from "components/basic/input";
import Link from "components/basic/link";
import { Span } from "components/basic/text";
import NewsSidebar from "components/pages/sidebar/news";
import { AvatarUploader } from "components/pages/uploader";
import configs from "configs";

interface SettingPageProps {
    handleProfileImage: (e: any) => void
    handleFullName: (e: any) => void
    handleUserJob: (e: any) => void
    handleUserBio: (e: any) => void
    handlePassword: (e: any) => void
    handleCpassword: (e: any) => void
    handleConfirm: (e: any) => void
    handleConfirmPassword: (e: any) => void
    isLoading: boolean
    isLoadingPassword: boolean
}

export default function SettingPageUI({ handleProfileImage, handleCpassword, handleFullName, handlePassword, handleUserBio, handleUserJob, handleConfirm, handleConfirmPassword, isLoading, isLoadingPassword }: SettingPageProps) {
    return (
        <Flex $style={{
            fDirection: "column",
            w: "100%",
            vAlign: "center",
            p:"2rem 1rem 1rem 1rem"
        }}>
            <Flex as="form" $style={{
                fDirection: "column",
                w: "100%",
                maxW: "50rem",
                mb: "5rem"
            }}>
                <Flex $style={{
                    fDirection: "column",
                    mb: "3rem"
                }}>
                    <Heading level={3}>Update Profile</Heading>
                </Flex>
                <Flex $style={{
                    fDirection: "column",
                    vAlign: "flex-start",
                    w: "100%",
                }}>
                    <Flex $style={{
                        mb: "2rem"
                    }}>
                        <AvatarUploader onUpload={(file: any) => handleProfileImage(file)} />
                    </Flex>
                    <Flex $style={{
                        gap: "1rem",
                        mb: "1rem",
                        w: "100%",
                        queries: {
                            620: {
                                fDirection: "column"
                            }
                        }
                    }}>
                        <Input onChange={(e: any) => handleFullName(e)} $style={{
                            bg: "#161616",
                            radius: "1rem"
                        }} placeholder="Enter your full name" label="FULLNAME" />
                        <Input onChange={(e: any) => handleUserJob(e)} $style={{
                            bg: "#161616",
                            radius: "1rem"
                        }} placeholder="Enter your job" label="JOB" />
                    </Flex>
                    <Flex $style={{
                        mb: "1rem",
                        w: "100%"
                    }}>
                        <Textarea onChange={(e: any) => handleUserBio(e)} placeholder="Enter your bio" $style={{
                            bg: "#161616",
                            radius: "1rem"
                        }} />
                    </Flex>
                    <Flex $style={{
                        hAlign: "flex-end",
                        w: "100%",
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
                            hover: "bg-hover"
                        }}>
                            Confirm
                        </Button>
                    </Flex>
                </Flex>
            </Flex>
            <Flex as="form" $style={{
                fDirection: "column",
                w: "100%",
                maxW: "50rem"
            }}>

                <Flex $style={{
                    fDirection: "column",
                    vAlign: "flex-start",
                    w: "100%",
                }}>
                    <Flex $style={{
                        gap: "1rem",
                        mb: "1rem",
                        w: "100%",
                        queries: {
                            620: {
                                fDirection: "column"
                            }
                        }
                    }}>
                        <Input label="Change password" type="password" onChange={(e: any) => handlePassword(e)} $style={{
                            bg: "#161616",
                            radius: "1rem"

                        }} placeholder="Enter your password" />
                        <Input label="Confirm New password" type="password" onChange={(e: any) => handleCpassword(e)} $style={{
                            bg: "#161616",
                            radius: "1rem"

                        }} placeholder="Confirm your password" />
                    </Flex>
                    <Flex $style={{
                        hAlign: "flex-end",
                        w: "100%",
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
                        <Button loading={isLoadingPassword} onClick={(e: any) => handleConfirmPassword(e)} $style={{
                            bg: "bg-2",
                            kind: "radius",
                            hover: "bg-hover"
                        }}>
                            Confirm
                        </Button>
                    </Flex>
                </Flex>
            </Flex>
            <NewsSidebar />
        </Flex>
    )
}