import Image from "next/image";
import React from "react";


const BigProfile: React.FC = () => {
    return <div className="absolute right-0 top-0 h-full">
        <Image className="h-full mix-luminosity" src="/images/profile-picture.png" width={661} height={881} alt={`${process.env.NEXT_PUBLIC_WEBSITE_NAME} Profile Picture`}/>
        <div className="absolute right-0 top-0 size-full background-100-gradient-linear"></div>
        <div className="absolute right-0 top-0 w-1/2 h-full bg-primary-200-rgba"></div>
        <div className="hero-rating">
            <p className="text-display-xl font-bold">5.0</p>
            <div className="flex">
                {Array.from({length: 5}).map((_, index) =>
                    <Image key={index} src="/images/icons/icon-star-yellow.png" width={32} height={32} alt="Star Icon"/>)}
            </div>
            <p className="text-xl font-semibold">Many Client Trust with me</p>
        </div>
    </div>;
};

export default BigProfile;
