import MainMenuItem from "@/components/header/MainMenuItem";
import MainMenusConst from "@/constants/MainMenus";
import React from "react";


const MainMenus: React.FC = () => {
    return <nav>
        <ul className="hidden gap-8 lg:flex">
            {MainMenusConst.map((mainMenu, index) =>
                <MainMenuItem key={index} mobile={false} href={mainMenu.href} text={mainMenu.text}/>)}
        </ul>
    </nav>;
};

export default MainMenus;
