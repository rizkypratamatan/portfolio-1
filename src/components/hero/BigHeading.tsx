import {Button} from "@/components/ui/button";
import React from "react";


const BigHeading: React.FC = () => {
    return <div className="absolute left-32 top-1/4 flex flex-col gap-15 w-201.75">
        <div className="flex flex-col gap-4">
            <div className="flex gap-4 items-center">
                <div className="basis-28.5 border-b border-text-100"></div>
                <h1 className="text-xl font-medium">Hi, I am {process.env.NEXT_PUBLIC_WEBSITE_NAME} Frontend
                    Developer</h1>
            </div>
            <h2 className="leading-20 text-display-4xl font-extrabold uppercase">Building Fast
                & <span className="text-primary-200">Interactive</span> Web Experiences.</h2>
            <p className="w-149.25 text-xl font-medium">Bridging creativity and functionality to deliver stunning,
                user-friendly web applications</p>
        </div>
        <Button className="w-75 green-light-button">Hire Me</Button>
    </div>;
};

export default BigHeading;
