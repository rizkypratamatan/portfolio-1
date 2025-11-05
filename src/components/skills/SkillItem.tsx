import React from "react";


type Props = {
    children: React.ReactNode;
};

const SkillItem: React.FC<Props> = ({children}) => {
    return <div className="flex items-center size-16 p-4 border-0_8 border-neutral-800 rounded-full">
        {children}
    </div>;
};

export default SkillItem;
