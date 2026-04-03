import styled from "styled-components";

export type StyledTableProps = {
    trBg?: string
    trHover?: string
}


export const StyledTable = styled.table<StyledTableProps>`
    text-align: left;
    width: 100%;
    border-collapse: separate;
    border-spacing: 0 1em;
    tr {
        ${({ trBg }) => trBg ? `background: ${trBg};` : ``}
    }
    tr {
        transition: background-color .3s;
        &:hover {
            ${({ trHover }) => trHover ? `background: ${trHover};` : ``}
        }
    }
`

export const StyledTr = styled.tr`
    padding-bottom: 1em;
    &:first-child { border-top-left-radius: 10px; }
    &:first-child { border-top-right-radius: 10px; }
    &:last-child { border-bottom-left-radius: 10px; }
    &:last-child { border-bottom-right-radius: 10px; }

    &:first-child { border-top-style: solid; }
    &:first-child { border-left-style: solid; }

`

export const StyledTh = styled.th`
    font-family: var(--heading-font);
    padding: 1rem;
`

export const StyledTd = styled.td`
    font-family: var(--body-font);
    padding: 1rem;
    
    &:first-child { border-top-left-radius: 10px; }
    &:last-child { border-top-right-radius: 10px; }
    &:first-child { border-bottom-left-radius: 10px; }
    &:last-child { border-bottom-right-radius: 10px; }
`