import React from "react";
import { StyledLink, StyledLinkPropsType } from "./style";

type LinkPropsType = {
    children: any
    to: string
    onClick?:any,
    $style?: StyledLinkPropsType
    target? : string
}

const Link: React.FC<LinkPropsType> = ({
    children,
    to,
    onClick,
    $style,
    target,
    ...rest
}) => {
    return (
        <StyledLink
            onClick={onClick}
            to={to}
            target={target}
            {...$style}
            {...rest}>
            {children}
        </StyledLink>
    )
}

export default Link;