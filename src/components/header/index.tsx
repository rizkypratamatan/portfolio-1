"use client";

import Logo from "@/components/header/Logo";
import MainMenus from "@/components/header/MainMenus";
import {MotionValue} from "motion";
import {motion, useScroll, useTransform} from "motion/react";
import React from "react";


const Header: React.FC = () => {
    const {scrollY} = useScroll();
    const background: MotionValue<string> = useTransform(scrollY, [0, 500], ['', '#000']);

    return <motion.header className="fixed z-50 flex gap-8 items-center w-full h-20 px-32 border-b border-neutral-800 duration-500" style={{background}}>
        <Logo/>
        <MainMenus/>
    </motion.header>;
};

export default Header;
