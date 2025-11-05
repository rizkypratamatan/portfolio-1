import SkillHeading from "@/components/skills/SkillHeading";
import SkillItem from "@/components/skills/SkillItem";
import SkillPercentageItem from "@/components/skills/SkillPercentageItem";
import SkillsConst from "@/constants/Skills";
import SkillsPercentageConst from "@/constants/SkillsPercentage";
import Image from "next/image";
import React from "react";


const Skills: React.FC = () => {
    return <section className="flex gap-14.5 items-center px-32 py-20">
        <div className="basis-131 flex flex-col gap-14.5">
            <SkillHeading/>
            <div className="flex flex-wrap gap-6 w-82">
                {SkillsConst.map((skill, index) => <SkillItem key={index}>
                    <Image className="size-full object-contain" src={skill.src} width={skill.width} height={skill.height} alt={skill.alt}/>
                </SkillItem>)}
            </div>
        </div>
        <div className="grow flex flex-col gap-6">
            {SkillsPercentageConst.map((skillPercentage, index) =>
                <SkillPercentageItem key={index} name={skillPercentage.name} percentage={skillPercentage.percentage}/>
            )}
        </div>
    </section>;
};

export default Skills;
