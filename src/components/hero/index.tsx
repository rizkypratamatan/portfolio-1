import Block from "@/components/Block";
import BigHeading from "@/components/hero/BigHeading";
import BigProfile from "@/components/hero/BigProfile";
import React from "react";


const Hero: React.FC = () => {
    return <div className="relative h-218.75 border-b border-neutral-800">
        <div className="absolute left-1/4 w-0 h-full border-l border-neutral-800"></div>
        <div className="absolute left-1/2 w-0 h-full border-l border-neutral-800"></div>
        <BigProfile/>
        <BigHeading/>
        <Block first="left-0 bottom-0" second="left-11.5 bottom-11.5" third="left-23 bottom-0"/>
    </div>;
};

export default Hero;
