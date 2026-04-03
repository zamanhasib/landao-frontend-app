import Flex from "components/basic/flex"
import Icon from "components/basic/icon"
import { Span } from "components/basic/text"

export const ProgressStatus = () => {
    return (
        <Flex $style={{
            vAlign: "center",
            gap: ".5rem"
        }}>
            <Icon icon={'progress'} />
            <Span>Pending</Span>
        </Flex>
    )
}

export const ConfirmStatus = () => {
    return (
        <Flex $style={{
            vAlign: "center",
            gap: ".5rem"
        }}>
            <Icon icon={'confirm'} />
            <Span>Confirm</Span>
        </Flex>
    )
}

export const CloseStatus = () => {
    return (
        <Flex $style={{
            vAlign: "center",
            gap: ".5rem"
        }}>
            <Icon icon={'cancel'} />
            <Span>Close</Span>
        </Flex>
    )
}