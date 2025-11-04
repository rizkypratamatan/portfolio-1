import Logo from "@/components/header/Logo";
import MainMenus from "@/components/header/MainMenus";
import React from "react";


const Header: React.FC = () => {
    return <header className="fixed z-50 flex gap-8 items-center w-full h-20 px-32 bg-background-100 border-b border-neutral-800">
        <Logo/>
        <MainMenus/>
    </header>;
};

export default Header;
