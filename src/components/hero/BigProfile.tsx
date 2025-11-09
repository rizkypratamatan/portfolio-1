"use client";

import {motion} from "motion/react";
import Image from "next/image";
import React from "react";


const BigProfile: React.FC = () => {
    return <div className="relative z-10 right-0 top-0 h-full max-h-165 bg-background-100 lg:absolute lg:max-h-full">
        <Image className="w-auto h-full mx-auto mix-blend-luminosity" src="/images/profile-picture.png" width={661} height={881} alt={`${process.env.NEXT_PUBLIC_WEBSITE_NAME} Profile Picture`}/>
        <div className="absolute right-0 top-0 size-full background-100-gradient-linear"></div>
        <div className="absolute right-0 top-0 w-1/2 h-full bg-primary-200-rgba"></div>
        <motion.div initial={{opacity: 0, x: 100}} animate={{opacity: 1, x: 0}} transition={{
            duration: 0.6,
            ease: 'easeOut'
        }} className="hero-rating">
            <p className="text-2xl md:text-display-xl font-bold">5.0</p>
            <div className="flex">
                {Array.from({length: 5}).map((_, index) =>
                    <Image key={index} className="size-6 md:size-8" src="/images/icons/icon-star-yellow.png" width={32} height={32} alt="Star Icon"/>)}
            </div>
            <p className="font-semibold md:text-xl">Many Client Trust with me</p>
        </motion.div>
    </div>;
};

export default BigProfile;
