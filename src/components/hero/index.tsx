import Block from "@/components/Block";
import BigHeading from "@/components/hero/BigHeading";
import BigProfile from "@/components/hero/BigProfile";
import React from "react";


const Hero: React.FC = () => {
    return <div id="home" className="relative flex flex-col-reverse top-20 mb-20 border-neutral-800 lg:top-0 lg:block lg:h-165 lg:mb-0 lg:border-b xl:h-218.5">
        <div className="absolute left-1/2 -top-20 w-0 h-full border-l border-neutral-800 lg:left-1/4 lg:top-0 lg:-z-10"></div>
        <div className="absolute left-3/4 top-0 w-0 h-full border-l border-neutral-800 lg:left-1/2 lg:-z-10"></div>
        <BigProfile/>
        <BigHeading/>
        <Block first="z-10 left-0 bottom-36 md:bottom-0" second="z-10 left-11.5 bottom-47.5 md:bottom-11.5" third="z-10 left-23 bottom-36 md:bottom-0"/>
    </div>;
};

export default Hero;
