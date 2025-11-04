import Image from "next/image";
import React from "react";


type Props = {
    number: string;
    heading: string;
    description: string;
};

const ServiceItem: React.FC<Props> = ({number, heading, description}) => {
    return <div className="basis-93.25 flex flex-col gap-6">
        <p>{number}</p>
        <div className="border-b border-neutral-800"></div>
        <Image src="/images/icons/icon-monitor-green.png" width={32} height={32} alt="Monitor Icon"/>
        <h3 className="text-display-sm font-semibold">{heading}</h3>
        <p className="text-xl text-neutral-400">{description}</p>
    </div>;
};

export default ServiceItem;
