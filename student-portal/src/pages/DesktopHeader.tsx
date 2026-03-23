import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function DesktopHeader() {
    const [isVisible, setVisible] = useState("none");
    const toogleMenus = () => {
        setVisible((isVisible === "none" ? "flex" : "none"));
    }
    return(
        <>
            <div className="navigationContainerDesktop">
                <div className="MobileDeskToggle"><div className="Logocontainer">Student Portal</div><div className="MobileButton" onClick={toogleMenus} style={{display:"none"}}>MENU</div></div>
                <div className="naviationLinkContainer">
                    <NavLink className="NavigationLinks" to="/MidtermLab/">Home</NavLink>
                    <NavLink className="NavigationLinks" to="/MidtermLab/pages/About">About</NavLink>
                    <NavLink className="NavigationLinks" to="/MidtermLab/pages/Services">Services</NavLink>
                    <NavLink className="NavigationLinks" to="/MidtermLab/pages/Contact">Contact</NavLink>
                    <NavLink className="NavigationLinks" to="/MidtermLab/pages/BookRequest">Book Request</NavLink>
                    <NavLink className="NavigationLinks" to="/MidtermLab/pages/EventFeedback">Event Feedback</NavLink>
                </div>
                <div style={{display:isVisible}} className="naviationLinkContainerMobile">
                    <NavLink onClick={toogleMenus} className="NavigationLinks" to="/MidtermLab/">Home</NavLink>
                    <NavLink  onClick={toogleMenus} className="NavigationLinks" to="/MidtermLab/pages/About">About</NavLink>
                    <NavLink onClick={toogleMenus} className="NavigationLinks" to="/MidtermLab/pages/Services">Services</NavLink>
                    <NavLink onClick={toogleMenus} className="NavigationLinks" to="/MidtermLab/pages/Contact">Contact</NavLink>
                    <NavLink onClick={toogleMenus} className="NavigationLinks" to="/MidtermLab/pages/BookRequest">Book Request</NavLink>
                    <NavLink onClick={toogleMenus} className="NavigationLinks" to="/MidtermLab/pages/EventFeedback">Event Feedback</NavLink>
                </div>
            </div>
        </>
    )
}