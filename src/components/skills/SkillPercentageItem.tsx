import React from "react";


type Props = {
    name: string;
    percentage: number;
};

const SkillPercentageItem: React.FC<Props> = ({name, percentage}) => {
    return <div className="flex gap-6 items-center">
        <div className="grow relative">
            <div className="absolute top-1/2 -z-10 w-full border-b border-neutral-800"></div>
            <div className="h-16 bg-primary-300 rounded-2xxl" style={{width: `${percentage}%`}}>
                <p className="px-6 leading-16 text-lg font-semibold">{name}</p>
            </div>
        </div>
        <p className="basis-27.75">{percentage}%</p>
    </div>;
};

export default SkillPercentageItem;
