import { StyledTable, StyledTableProps, StyledTd, StyledTh, StyledTr } from "./style";

interface TableProps {
    children?: any
    [key: string]: any
    $style?: StyledTableProps

}

export default function Table({ $style, children, ...rest }: TableProps) {
    return (
        <StyledTable {...$style} {...rest}>
            {
                children
            }
        </StyledTable>
    )
}

export const Tr = ({ children, ...rest }: TableProps) => {
    return (
        <StyledTr {...rest}>
            {
                children
            }
        </StyledTr>
    )
}
export const Td = ({ children, ...rest }: TableProps) => {
    return (
        <StyledTd {...rest}>
            {
                children
            }
        </StyledTd>
    )
}
export const Th = ({ children, ...rest }: TableProps) => {
    return (
        <StyledTh {...rest}>
            {
                children
            }
        </StyledTh>
    )
}