"use client";

import {Button} from "@/components/ui/button";
import {motion} from "motion/react";
import React from "react";


const BigHeading: React.FC = () => {
    return <motion.div initial={{opacity: 0, x: -100}} animate={{opacity: 1, x: 0}} transition={{
        duration: 0.6,
        ease: 'easeOut'
    }} className="grow relative z-10 flex flex-col gap-15 justify-center px-4 py-10 md:px-30 lg:absolute lg:left-32 lg:top-[calc(50%+5rem)] lg:w-201.75 lg:max-w-1/2 lg:p-0 lg:-translate-y-1/2 2xl:max-w-2/3">
        <div className="flex flex-col gap-4">
            <div className="flex gap-4 items-center">
                <div className="basis-5.25 border-b border-text-100 xl:basis-28.5"></div>
                <h1 className="font-medium md:text-lg lg:text-xl">Hi, I
                    am {process.env.NEXT_PUBLIC_PROFILE_NAME} Frontend
                    Developer</h1>
            </div>
            <h2 className="leading-12 text-4xl font-extrabold uppercase md:leading-16 md:text-display-2xl xl:leading-20 xl:text-display-4xl">Building
                Fast
                & <span className="text-primary-200">Interactive</span> Web Experiences.</h2>
            <p className="text-lg font-medium lg:w-149.25 lg:text-xl">Bridging creativity and functionality to deliver
                stunning,
                user-friendly web applications</p>
        </div>
        <Button className="w-full green-light-button md:w-75">Hire Me</Button>
    </motion.div>;
};

export default BigHeading;
