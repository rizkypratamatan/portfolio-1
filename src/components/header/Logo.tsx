import React from "react";


const Logo: React.FC = () => {
    return <h1 className="grow flex gap-2 items-center">
        <div className="basis-10 border-b border-text-100"></div>
        <span className="text-xl font-bold text-primary-200">{process.env.NEXT_PUBLIC_WEBSITE_NAME}.</span>
    </h1>;
};

export default Logo;
