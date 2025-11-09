import React from "react";


type Props = {
    children: React.ReactNode;
};

const SkillItem: React.FC<Props> = ({children}) => {
    return <div className="flex items-center size-12 p-2.5 border-0_8 border-neutral-800 rounded-full md:size-16 md:p-4">
        {children}
    </div>;
};

export default SkillItem;
