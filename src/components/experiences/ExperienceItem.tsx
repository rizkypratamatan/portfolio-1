import Image from "next/image";
import React from "react";


type Props = {
    dark: boolean;
    text: string;
};

const ExperienceItem: React.FC<Props> = ({dark, text}) => {
    return <div className="flex gap-3">
        <Image src={`${dark ? '/images/icons/icon-list-dark-green.png': '/images/icons/icon-list-green.png'}`} width={32} height={32} alt="Green List Icon"/>
        <p className={`${dark ? 'text-neutral-400' : ''} grow text-xl font-bold`}>{text}</p>
    </div>;
};

export default ExperienceItem;
