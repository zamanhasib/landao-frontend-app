import Button from "components/basic/button";
import Flex from "components/basic/flex";
import Icon from "components/basic/icon";
import Link from "components/basic/link";
import { Span } from "components/basic/text";
import configs from "configs";

interface HeaderProps {
    handleMenu: any
    loginStatus: boolean
}

const LandingHeaderUI = ({ handleMenu, loginStatus }: HeaderProps) => {

    return (
        <Flex $style={{
            vAlign: "center",
            hAlign: "center",
            w: "100%",
            p: "1rem"
        }}>
            <Flex $style={{
                w: "100%",
                maxW: "1440px",
                vAlign: "center",
                hAlign: "space-between",
            }}>
                <Icon icon={'logo'} />
                <Flex $style={{
                    gap: "2rem",
                    queries: {
                        680: {
                            display: "none"
                        }
                    }
                }}>
                    <a href="#about">
                        <Span level={5}>About</Span>
                    </a>
                    <a href="#pros">
                        <Span level={5}>Pros</Span>
                    </a>
                    <a href="#vision">
                        <Span level={5}>Vision</Span>
                    </a>
                    <a href="#teams">
                        <Span level={5}>Teams</Span>
                    </a>
                </Flex>
                <Flex $style={{
                    display: "none",
                    queries: {
                        680: {
                            display: "block"
                        }
                    }
                }}>
                    <Icon onClick={handleMenu} icon='menu' />
                </Flex>
                <Flex $style={{
                    queries: {
                        680: {
                            display: "none"
                        }
                    }
                }}>
                    <Link
                        to={
                            loginStatus ?
                                configs.appConfigs.appPath.APP_PREFIX
                                :
                                configs.appConfigs.appPath.SIGNIN_PREFIX
                        }
                    >
                        <Span>Go to DAO</Span>
                    </Link>
                </Flex>
            </Flex>
        </Flex>
    )
}

export default LandingHeaderUI;