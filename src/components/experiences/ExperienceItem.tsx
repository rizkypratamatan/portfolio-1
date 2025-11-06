import Image from "next/image";
import React from "react";


type Props = {
    text: string;
};

const ExperienceItem: React.FC<Props> = ({text}) => {
    return <div className="flex gap-3">
        <Image src="/images/icons/icon-list-green.png" width={32} height={32} alt="Green List Icon"/>
        <p className="grow text-xl font-bold">{text}</p>
    </div>;
};

export default ExperienceItem;
