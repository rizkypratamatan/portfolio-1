import MainMenuItem from "@/components/header/MainMenuItem";
import MainMenusConst from "@/constants/MainMenus";
import React from "react";


const MainMenus: React.FC = () => {
    return <nav>
        <ul className="flex gap-8">
            {MainMenusConst.map((mainMenu, index) =>
                <MainMenuItem key={index} href={mainMenu.href} text={mainMenu.text}/>)}
        </ul>
    </nav>;
};

export default MainMenus;
