import SectionTitle from "@/components/SectionTitle";
import {Button} from "@/components/ui/button";
import WorkItem from "@/components/works/WorkItem";
import WorksConst from "@/constants/Works";
import Image from "next/image";
import React, {Fragment} from "react";


const Works: React.FC = () => {
    return <section className="flex flex-col gap-12 px-30 py-20">
        <SectionTitle title="Working" description="Why Choose Me?"/>
        <div className="flex gap-20">
            {WorksConst.map((work, index) =>
                <div key={index} className="basis-1/2 flex flex-col gap-8">
                    <h4 className="text-display-sm font-bold text-center uppercase">{work.title}</h4>
                    <Image className="mx-auto bg-neutral-900 rounded-full" src={work.src} width={80} height={80} alt="Avatar"/>
                    {work.text.map((text, index1) => <Fragment key={index1}>
                        <WorkItem dark={work.dark} text={text}/>
                        {index1 < work.text.length - 1 && <div className="border-b border-neutral-800"></div>}
                    </Fragment>)}
                </div>)}
        </div>
        <Button className="w-75 mx-auto green-light-button">Hire Me</Button>
    </section>;
};

export default Works;
