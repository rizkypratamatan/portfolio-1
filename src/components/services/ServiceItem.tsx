import Image from "next/image";
import React from "react";


type Props = {
    number: string;
    heading: string;
    description: string;
};

const ServiceItem: React.FC<Props> = ({number, heading, description}) => {
    return <div className="flex flex-col gap-6 md:basis-93.25">
        <p className="text-neutral-400">{number}</p>
        <div className="border-b border-neutral-800"></div>
        <Image src="/images/icons/icon-monitor-green.png" width={32} height={32} alt="Monitor Icon"/>
        <h3 className="text-xl font-semibold md:text-display-sm">{heading}</h3>
        <p className="text-neutral-400 md:text-xl">{description}</p>
    </div>;
};

export default ServiceItem;
