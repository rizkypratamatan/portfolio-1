import React from "react";
import {TypeAnimation} from "react-type-animation";


const Logo: React.FC = () => {
    const name: string = process.env.NEXT_PUBLIC_PROFILE_NAME ?? '';

    return <div className="grow flex gap-2 items-center">
        <div className="basis-6 border-b border-text-100 md:basis-10"></div>
        <p className="typed">
            <TypeAnimation
                cursor={false}
                sequence={[name, 1000, 'Frontend Programmer', 1000,
                    'Javascript Programmer', 1000, 'React Programmer', 1000,
                    'Next.js Programmer', 1000,
                ]} speed={50} repeat={Infinity}/>
        </p>
    </div>;
};

export default Logo;
