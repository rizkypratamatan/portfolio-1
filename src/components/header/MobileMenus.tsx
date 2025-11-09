import MainMenuItem from "@/components/header/MainMenuItem";
import MainMenusConst from "@/constants/MainMenus";
import React from "react";


type Props = {
    open: boolean;
};

const MobileMenus: React.FC<Props> = ({open}) => {
    return <div className={`${open ? '' : ' translate-x-full'} fixed left-0 top-20 z-50 w-full h-[calc(100%-5rem)] bg-background-100 duration-300 lg:hidden`}>
        <nav className="pl-4 pt-4">
            <ul className="flex flex-col gap-2">
                {MainMenusConst.map((mainMenu, index) =>
                    <MainMenuItem key={index} mobile={true} href={mainMenu.href} text={mainMenu.text}/>)}
            </ul>
        </nav>
    </div>;
};

export default MobileMenus;
