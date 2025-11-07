import React from "react";


type Props = {
    title: string;
    description: string;
};

const SectionTitle: React.FC<Props> = ({title, description}) => {
    return <div className="flex flex-col gap-2">
        <h2 className="text-lg text-primary-200 text-center uppercase">{title}</h2>
        <h3 className="relative leading-15 text-display-2xl font-extrabold text-center uppercase">{description}</h3>
    </div>;
};

export default SectionTitle;
