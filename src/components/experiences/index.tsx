import ExperienceHeading from "@/components/experiences/ExperienceHeading";
import ExperienceItem from "@/components/experiences/ExperienceItem";
import {Button} from "@/components/ui/button";
import ExperiencesConst from "@/constants/Experiences";
import Image from "next/image";
import React, {Fragment} from "react";


const Experiences: React.FC = () => {
    return <section className="flex flex-col gap-12 px-30 py-20">
        <ExperienceHeading/>
        <div className="flex gap-20">
            {ExperiencesConst.map((experience, index) =>
                <div key={index} className="basis-1/2 flex flex-col gap-8">
                    <h4 className="text-display-sm font-bold text-center uppercase">{experience.title}</h4>
                    <Image className="mx-auto bg-neutral-900 rounded-full" src={experience.src} width={80} height={80} alt="Avatar"/>
                    {experience.text.map((text, index1) => <Fragment key={index1}>
                        <ExperienceItem dark={experience.dark} text={text}/>
                        {index1 < experience.text.length - 1 && <div className="border-b border-neutral-800"></div>}
                    </Fragment>)}
                </div>)}
        </div>
        <Button className="mx-auto green-light-button">Hire Me</Button>
    </section>;
};

export default Experiences;
