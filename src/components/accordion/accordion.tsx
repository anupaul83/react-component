import { useState } from "react"
import { AccordionContainer, CardContainer, Chevron, Content, Header } from "./accordionStyles"

type AccordionItem={
    id: string
    heading: string;
    content: string;

}

interface PropsIF{
    items: AccordionItem[]
    shape: string
    fill: string
    stroke: string
    spacing: string
    font: string
}

export default function Accordion({items,shape,fill,stroke,spacing,font}:PropsIF){
    const [openStates, setOpenStates] = useState<boolean[]>(() => items.map((item:any) => false));

    const toggleItem = (index: number) => {
        setOpenStates((prev) =>
            prev.map((isOpen, i) =>
                i === index ? !isOpen : isOpen
            )
        );
    };

    return(
        <AccordionContainer spacing={spacing} shape={shape}>
            {items.map((item: any, index: number) => {
                const isOpen = openStates[index];

                return(
                    <CardContainer spacing={spacing} shape={shape} fill={fill} stroke={stroke} onClick={() => toggleItem(index)}>
                        <Header shape={shape} spacing={spacing} font={font}>
                            {item.heading}
                            <Chevron isOpen={isOpen}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                    <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2"/>
                                </svg>
                            </Chevron>
                        </Header>
                        {isOpen &&<Content shape={shape} spacing={spacing} font={font}>
                            {item.content}
                        </Content>}
                    </CardContainer>
                )
            })}
        </AccordionContainer>
    )
}