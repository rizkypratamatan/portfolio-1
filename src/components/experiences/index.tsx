import SectionTitle from "@/components/SectionTitle";
import ExperiencesConst from "@/constants/Experiences";
import Image from "next/image";
import React, {Fragment} from "react";


const Experience: React.FC = () => {
    return <section className="relative flex flex-col gap-16 px-32 py-20">
        <SectionTitle title="Experience" description="Profesional Work"/>
        <div className="relative grid grid-cols-[1fr_3rem_1fr] gap-16 items-center">
            {ExperiencesConst.map((experience, index) => <Fragment key={index}>
                {index % 2 === 0 ? <Fragment>
                        <div></div>
                        <div className="flex justify-center items-center size-12 bg-background-100 border border-neutral-800 rounded-full text-primary-200">{index + 1}</div>
                        <div className="flex flex-col gap-4 p-6 border border-neutral-800 rounded-2xxl">
                            <div className="flex gap-4 justify-between items-start">
                                <div className="flex flex-col gap-1">
                                    <p className="text-lg font-medium text-neutral-400">{experience.year}</p>
                                    <p className="text-2xl font-bold">{experience.position}</p>
                                </div>
                                <Image src={experience.src} width={114} height={48} alt={experience.alt}/>
                            </div>
                            <p className="text-neutral-400">{experience.description}</p>
                        </div>
                    </Fragment> :
                    <Fragment>
                        <div className="flex flex-col gap-4 p-6 border border-neutral-800 rounded-2xxl">
                            <div className="flex gap-4 justify-between items-start">
                                <div className="flex flex-col gap-1">
                                    <p className="text-lg font-medium text-neutral-400">{experience.year}</p>
                                    <p className="text-2xl font-bold">{experience.position}</p>
                                </div>
                                <Image src={experience.src} width={114} height={48} alt={experience.alt}/>
                            </div>
                            <p className="text-neutral-400">{experience.description}</p>
                        </div>
                        <div className="flex justify-center items-center size-12 bg-background-100 border border-neutral-800 rounded-full text-primary-200">{index + 1}</div>
                        <div></div>
                    </Fragment>}
            </Fragment>)}
            <div className="absolute left-1/2 -z-10 h-10/12 border-l border-neutral-800"></div>
        </div>
        <div className="absolute right-0 bottom-0 size-11.5 bg-primary-400"></div>
        <div className="absolute right-11.5 bottom-11.5 size-11.5 bg-primary-400"></div>
        <div className="absolute right-0 bottom-23 size-11.5 bg-primary-400"></div>
    </section>;
};

export default Experience;
