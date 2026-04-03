import Flex from "components/basic/flex";
import Heading from "components/basic/heading";
import { P, Span } from "components/basic/text";
import Link from "components/basic/link";
import { Input } from "components/basic/input";
import styled from "styled-components";
import Button from "components/basic/button";
import Constants from "constant";
import Icon from "components/basic/icon";
import configs from "configs";

interface formProps {
    email?: (e: any) => void,
    password?: (e: any) => void,
    cpassword?: (e: any) => void,
    submit?: (e: any) => void
    isLoading?: boolean
}

export default function Form({ email, password, cpassword, submit, isLoading }: formProps) {
    return (
        <SigninWrapper>
            <Flex as="form" $style={{
                vAlign: "center",
                fDirection: "column",
                gap: "2rem",
                w: "100%",
                maxW: "25rem"
            }}>
                <Flex $style={{
                    fDirection: "column",
                    vAlign: "center",
                    gap: "2rem",
                    w: "100%"
                }}>
                    <Flex $style={{
                        fDirection: "column",
                        gap: "2rem",
                        vAlign: "center",
                        w: "100%"
                    }}>
                        <Link to={configs.appConfigs.appPath.PUBLIC_PREFIX}>
                            <Icon icon="logo" />
                        </Link>
                        <Heading level={4} $style={{
                            color: "white"
                        }}>Create your account</Heading>
                        <Flex $style={{
                            fDirection: "column",
                            w: "100%",
                            gap: "1rem"
                        }}>
                            <Flex $style={{
                                fDirection: "column",
                                gap: "1rem",
                                mb: "0.5rem"
                            }}>
                                <Input $style={{
                                    bg: "white",
                                    color: "black",
                                    radius: "1rem"
                                }} onChange={(e: any) => email && email(e)} placeholder="Email Address" />
                                <Input onChange={(e: any) => password && password(e)} $style={{
                                    bg: "white",
                                    color: "black",
                                    radius: "1rem"
                                }} type="password" placeholder="Password" />
                                <Input onChange={(e: any) => cpassword && cpassword(e)} $style={{
                                    bg: "white",
                                    color: "black",
                                    radius: "1rem"
                                }} type="password" placeholder="Confirm Password" />
                            </Flex>
                            <Flex $style={{
                                hAlign: "flex-end"
                            }}>
                                <Link to={configs.appConfigs.appPath.FORGOT_PREFIX}>
                                    <Span color="primary">Forgot password</Span>
                                </Link>
                            </Flex>
                            <Button loading={isLoading} disabled={isLoading} onClick={(e: any) => submit && submit(e)} $style={{
                                bg: "bg-2",
                                kind: "radius",
                                hover: "bg-hover"
                            }}>Sign up</Button>
                        </Flex>
                    </Flex>
                </Flex>
                <Flex $style={{
                    vAlign: "center",
                    gap: ".5rem"
                }}>
                    <P>
                        Don't you have account ?
                    </P>
                    <Link to={configs.appConfigs.appPath.SIGNIN_PREFIX} $style={{
                        color: "color-2"
                    }}>
                        Sign in
                    </Link>
                </Flex>
            </Flex>
        </SigninWrapper>
    )
}

const SigninWrapper = styled.section`
    height:100vh;
    background-size:cover !important;
    position:relative;
    z-index:1;
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:center;
    padding: 1rem;
    background: url(${Constants.Imgs.BG});
    &:before {
        content:"";
        background-color:rgba(0,0,0,.7);
        width:100%;
        height:100%;
        position:absolute;
        z-index:10;
    }
    form {
        position:relative;
        z-index:15;
    }
`