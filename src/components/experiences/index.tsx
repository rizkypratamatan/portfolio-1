import Block from "@/components/Block";
import SectionTitle from "@/components/SectionTitle";
import ExperiencesConst from "@/constants/Experiences";
import Image from "next/image";
import React, {Fragment} from "react";


const Experience: React.FC = () => {
    return <section className="relative flex flex-col gap-6 px-4 py-10 md:gap-16 md:px-32 md:py-20">
        <SectionTitle title="Experience" description="Profesional Work"/>
        <div className="relative z-10 grid grid-cols-[3rem_1fr] gap-6 items-center md:gap-16 lg:grid-cols-[1fr_3rem_1fr]">
            {ExperiencesConst.map((experience, index) => <Fragment key={index}>
                {index % 2 === 0 ? <Fragment>
                        <div className="hidden lg:block"></div>
                        <div className="flex justify-center items-center size-10 bg-background-100 border border-neutral-800 rounded-full text-primary-200 md:size-12">{index + 1}</div>
                        <div className="flex flex-col gap-4 p-4 bg-background-100 border border-neutral-800 rounded-2xxl md:p-6">
                            <div className="flex flex-col gap-1 justify-between items-start md:flex-row md:gap-4">
                                <div className="flex flex-col gap-1">
                                    <p className="text-sm font-medium text-neutral-400 md:text-lg">{experience.year}</p>
                                    <p className="font-bold md:text-2xl">{experience.position}</p>
                                </div>
                                <Image className="w-auto h-8 md:h-12" src={experience.src} width={114} height={48} alt={experience.alt}/>
                            </div>
                            <p className="text-sm text-neutral-400 md:text-base">{experience.description}</p>
                        </div>
                    </Fragment> :
                    <Fragment>
                        <div className="col-start-2 col-end-3 flex flex-col gap-4 p-4 bg-background-100 border border-neutral-800 rounded-2xxl lg:col-start-1 lg:col-end-2 md:p-6">
                            <div className="flex flex-col gap-1 justify-between items-start md:flex-row md:gap-4">
                                <div className="flex flex-col gap-1">
                                    <p className="text-sm font-medium text-neutral-400 md:text-lg">{experience.year}</p>
                                    <p className="font-bold md:text-2xl">{experience.position}</p>
                                </div>
                                <Image className="w-auto h-8 md:h-12" src={experience.src} width={114} height={48} alt={experience.alt}/>
                            </div>
                            <p className="text-sm text-neutral-400 md:text-base">{experience.description}</p>
                        </div>
                        <div className="col-start-1 col-end-2 flex justify-center items-center size-10 bg-background-100 border border-neutral-800 rounded-full text-primary-200 md:size-12 lg:col-start-2 lg:col-end-3" style={{
                            gridRow: `${index + 1}/${index + 2}`,
                        }}>{index + 1}</div>
                        <div className="hidden lg:block"></div>
                    </Fragment>}
            </Fragment>)}
            <div className="absolute left-5 -z-10 h-9/12 border-l border-neutral-800 lg:left-1/2"></div>
        </div>
        <Block first="right-0 -bottom-16.5 md:bottom-0" second="right-11.5 -bottom-5 md:bottom-11.5" third="right-0 bottom-6.5 md:bottom-23"/>
    </section>;
};

export default Experience;
