import styled from "styled-components";

interface AccordionContainerIF{
    spacing:string
    shape:string
}

export const AccordionContainer=styled.div<AccordionContainerIF>`
    display: flex;
    flex-direction: column;
    width: auto;
    overflow-y: auto;
    gap: ${props=> props.theme.accordion.spacing[props.spacing].gap};
    padding: ${props=> props.theme.accordion.spacing[props.spacing].padding};
    height: ${props=> props.theme.accordion.shape[props.shape].height};
    border-radius: ${props => props.theme.accordion.shape[props.shape].radius}
`
interface CardContainerIF{
    spacing:string;
    shape: string;
    fill: string;
    stroke: string;
}

export const CardContainer=styled.div<CardContainerIF>`
    
    width: ${props=> props.theme.accordion.shape[props.shape].width};
    border-radius: ${props => props.theme.accordion.shape[props.shape].radius};
    background-color: ${props => props.theme.accordion.fill[props.fill]};
    border: ${props => props.theme.accordion.stroke[props.stroke]}
`
interface HeaderPropsIF{
    shape:string;
    spacing:string;
    font: string
}
export const Header=styled.div<HeaderPropsIF>`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    border-radius: ${props => props.theme.accordion.shape[props.shape].radius};
    height: ${props=> props.theme.accordion.shape[props.shape].headerHeight};
    padding: ${props=> props.theme.accordion.spacing[props.spacing].padding};
    color: ${props=> props.theme.accordion.font[props.font].headerFont};
    font-size: 24px;
    font-weight: 600;
`
interface ContentPropsIF{
    shape:string;
    spacing:string;
    font:string;
}
export const Content=styled.div<ContentPropsIF>`
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    border-radius: ${props => props.theme.accordion.shape[props.shape].radius};
    padding:${props=> props.theme.accordion.spacing[props.spacing].padding};
    height: ${props=> props.theme.accordion.shape[props.shape].dropDownHeight};
    color: ${props=> props.theme.accordion.font[props.font].bodyFont};
    font-size: 16px;
    font-weight: 600;
`
interface ChevronPropsIF{
    isOpen:boolean
    
}

export const Chevron=styled.div<ChevronPropsIF>`
    
    transform: rotate(${({ isOpen }) => (isOpen ? "180deg" : "0deg")});
    transition: transform 0.2s linear;
`