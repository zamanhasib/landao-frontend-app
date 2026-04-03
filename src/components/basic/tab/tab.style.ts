import styled from "styled-components";

export const TabWrapper = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
`

export const TabListWrapper = styled.div`
    display: flex;
    gap: 1rem;
    
`

interface TabContentWrapperProps {
    isActive: boolean
}

export const TabContentWrapper = styled.div<TabContentWrapperProps>`
    background-color: #0F0F13;
    padding: 1rem;
    display:${(props) => props.isActive ? 'flex' : 'none'};
    flex-direction: column;
    flex: 1;
`

interface TabHeaderWrapperProps {
    isActive: boolean
}

export const TabHeaderWrapper = styled.div<TabHeaderWrapperProps>`
    padding: 1rem;
    border-radius: 1rem 1rem 0 0;
    cursor: pointer;
    background-color:${(props) => props.isActive ? '#0F0F13' : '#090909'};
`
