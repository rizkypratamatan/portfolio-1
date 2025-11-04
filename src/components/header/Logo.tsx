import React from "react";


const Logo: React.FC = () => {
    return <div className="grow flex gap-2 items-center">
        <div className="basis-10 border-b border-text-100"></div>
        <p className="text-xl font-bold text-primary-200">{process.env.NEXT_PUBLIC_WEBSITE_NAME}</p>
    </div>;
};

export default Logo;
