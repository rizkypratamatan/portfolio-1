import React from "react";


type Props = {
    title: string;
    description: string;
};

const SectionTitle: React.FC<Props> = ({title, description}) => {
    return <div className="flex flex-col gap-2">
        <h2 className="text-primary-200 text-center uppercase md:text-lg">{title}</h2>
        <h3 className="relative leading-11.5 text-display-md font-extrabold text-center uppercase md:leading-15 md:text-display-2xl">{description}</h3>
    </div>;
};

export default SectionTitle;
