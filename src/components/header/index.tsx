"use client";

import DarkToggle from "@/components/header/DarkToggle";
import Logo from "@/components/header/Logo";
import MainMenus from "@/components/header/MainMenus";
import MobileMenus from "@/components/header/MobileMenus";
import {useStore} from "@/stores/store";
import {MotionValue} from "motion";
import {motion, useScroll, useTransform} from "motion/react";
import Image from "next/image";
import React, {useState} from "react";


const Header: React.FC = () => {
    const {dark} = useStore();
    const [open, setOpen] = useState<boolean>(false);
    const [icon, setIcon] = useState<string>('icon-hamburger-white');

    const {scrollY} = useScroll();
    const background: MotionValue<string> = useTransform(scrollY, [0, 500], ['', dark ? '#000' : '#fff']);

    const mobileMenuToggle = (open: boolean) => {
        setOpen(open);

        if(open) {
            setIcon('icon-close-white');
        } else {
            setIcon('icon-hamburger-white');
        }
    };

    return <motion.header className="fixed z-50 flex gap-8 items-center w-full h-20 px-4 border-b border-neutral-800 duration-500 lg:px-8 2xl:px-32" style={{background}}>
        <Logo/>
        <MainMenus/>
        <DarkToggle/>
        <Image className="size-6 cursor-pointer md:size-8 lg:hidden" src={`/images/icons/${icon}.png`} width={32} height={32} alt="Hamburger Icon" onClick={() => mobileMenuToggle(!open)}/>
        <MobileMenus open={open}/>
    </motion.header>;
};

export default Header;
