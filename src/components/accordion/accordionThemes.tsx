import { AccordionThemeIF } from "./accordionThemeIF";

const AccordionThemes : AccordionThemeIF = {
    shape: {
        normal: { width: "40vw",height:"auto", headerHeight: "6vh", dropDownHeight: "auto", radius: "2vh" }
    },
    stroke: {
        none: "none",
        normal: "1px solid black",
        orange: "1px solid #FF6D00",
        chevron: "2px solid #FFFFFF"
    },
    fill: {
        normal: "#2C2C2C",
        dark: "#1F1F1F",
        grey: "#4B4B4B"
    },
    spacing: {
        none: {gap:"0px", padding: "0px"},
        normal: {gap: "0.9vh", padding: "0.7vh 1vw"}
    },
    font: {
        primary: {headerFont:"#DADDDD", bodyFont:"#9E9E9E"},
        normal: {headerFont:"#FFFFFF", bodyFont:"#FFFFFF"}
    }
}

export default AccordionThemes