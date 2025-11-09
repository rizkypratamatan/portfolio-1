import Block from "@/components/Block";
import Image from "next/image";
import React from "react";


const About: React.FC = () => {
    return <section id="about" className="flex flex-col px-4 py-10 md:relative md:px-32 md:py-30">
        <div className="flex flex-col gap-4 md:gap-16">
            <div className="flex flex-col gap-4">
                <h2 className="text-primary-200 text-center uppercase lg:text-lg">About Me</h2>
                <h3 className="relative leading-11.5 text-display-md font-extrabold text-center uppercase md:leading-15 md:text-display-2xl">
                    Crafting Seamless<br/><span className="text-primary-200">High-Performance Web</span><br/>Experiences
                </h3>
            </div>
            <p className="mx-auto text-neutral-400 text-center xl:w-249">I love turning designs into interactive,
                high-performance websites. With a keen eye for detail and a deep understanding of frontend technologies,
                I
                create smooth and visually appealing user experiences.</p>
        </div>
        <div className="relative left-0 top-0 w-full h-72 sm:h-92 md:absolute md:h-full">
            <Image className="absolute left-[3%] top-8 -z-10 w-42.5 sm:w-59.5 md:left-[22%]" src="/images/image-about-1.png" width={238} height={178} alt="About Me Image"/>
            <Image className="absolute right-[3%] top-22 -z-10 w-33.5 sm:w-62.5 md:right-[17%]" src="/images/image-about-2.png" width={250} height={187} alt="About Me Image"/>
            <Image className="absolute right-[34%] top-52 -z-10 sm:top-74" src="/images/image-about-3.png" width={117} height={88} alt="About Me Image"/>
            <Block first="-left-4 -bottom-10 md:left-0 md:bottom-0" second="left-7.5 bottom-1.5 md:left-11.5 md:bottom-11.5" third="-left-4 bottom-13 md:left-0 md:bottom-23"/>
        </div>
    </section>;
};

export default About;
