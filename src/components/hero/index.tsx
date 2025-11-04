import BigHeading from "@/components/hero/BigHeading";
import BigProfile from "@/components/hero/BigProfile";
import SquareIcon from "@/components/hero/SquareIcon";
import React from "react";


const Hero: React.FC = () => {
    return <div className="relative h-218.75 border-b border-neutral-800">
        <BigProfile/>
        <BigHeading/>
        <SquareIcon/>
    </div>;
};

export default Hero;
