import React from "react";


type Props = {
    children: React.ReactNode;
    name: string;
    description: string;
};

const PortfolioItem: React.FC<Props> = ({children, name, description}) => {
    return <div className="flex flex-col gap-3 md:gap-4">
        {children}
        <h4 className="text-xl font-bold md:text-2xl">{name}</h4>
        <p className="text-sm text-neutral-400 md:text-base">{description}</p>
    </div>;
};

export default PortfolioItem;
