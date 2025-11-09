import SectionTitle from "@/components/SectionTitle";
import {Button} from "@/components/ui/button";
import WorkItem from "@/components/works/WorkItem";
import WorksConst from "@/constants/Works";
import Image from "next/image";
import React, {Fragment} from "react";


const Works: React.FC = () => {
    return <section className="flex flex-col gap-6 px-4 py-10 md:gap-12 md:px-30 md:py-20">
        <SectionTitle title="Working" description="Why Choose Me?"/>
        <div className="flex flex-col gap-6 md:gap-20 lg:flex-row">
            {WorksConst.map((work, index) =>
                <div key={index} className="work">
                    <h4 className="text-xl font-bold text-center uppercase md:text-display-sm">{work.title}</h4>
                    <Image className="size-15 mx-auto bg-neutral-900 rounded-full md:size-20" src={work.src} width={80} height={80} alt="Avatar"/>
                    {work.text.map((text, index1) => <Fragment key={index1}>
                        <WorkItem dark={work.dark} text={text}/>
                        <div className="border-b border-neutral-800"></div>
                    </Fragment>)}
                </div>)}
        </div>
        <Button className="w-75 mx-auto green-light-button">Hire Me</Button>
    </section>;
};

export default Works;
