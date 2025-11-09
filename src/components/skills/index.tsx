import SkillHeading from "@/components/skills/SkillHeading";
import SkillItem from "@/components/skills/SkillItem";
import SkillPercentageItem from "@/components/skills/SkillPercentageItem";
import SkillsConst from "@/constants/Skills";
import SkillsPercentageConst from "@/constants/SkillsPercentage";
import Image from "next/image";
import React from "react";


const Skills: React.FC = () => {
    return <section id="skill" className="flex flex-col gap-10 px-4 py-10 md:px-32 md:py-20 lg:flex-row lg:gap-14.5 lg:items-center">
        <div className="flex flex-col gap-6 lg:basis-80 xl:basis-131 md:gap-14.5">
            <SkillHeading/>
            <div className="flex flex-wrap gap-6 w-66 md:w-82">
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
