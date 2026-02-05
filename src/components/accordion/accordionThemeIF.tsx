interface AccordionThemeIF{
    shape: Record <string, {width:string,height:string, headerHeight:string, dropDownHeight:string, radius: string}>
    stroke: Record <string, string>
    fill: Record <string, string>
    spacing: Record <string, {gap:string, padding:string}>
    font: Record <string,{headerFont:string,bodyFont:string}>
}

export type {AccordionThemeIF}