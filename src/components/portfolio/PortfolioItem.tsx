import React from "react";


type Props = {
    children: React.ReactNode;
    name: string;
    description: string;
};

const PortfolioItem: React.FC<Props> = ({children, name, description}) => {
    return <div className="flex flex-col gap-4">
        {children}
        <h4 className="text-2xl font-bold">{name}</h4>
        <p className="text-neutral-400">{description}</p>
    </div>;
};

export default PortfolioItem;
