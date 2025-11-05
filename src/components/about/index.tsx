import Image from "next/image";
import React from "react";


const About: React.FC = () => {
    return <section className="relative flex flex-col gap-16 px-32 py-30">
        <div className="flex flex-col gap-4">
            <h2 className="text-lg text-primary-200 text-center uppercase">About Me</h2>
            <h3 className="relative leading-15 text-display-2xl font-extrabold text-center uppercase">
                <Image className="absolute left-[22%] -top-32 -z-10" src="/images/image-about-1.png" width={238} height={178} alt="About Me Image"/>
                <Image className="absolute right-[17%] -top-25 -z-10" src="/images/image-about-2.png" width={250} height={187} alt="About Me Image"/>
                <Image className="absolute right-[34%] -bottom-10 -z-10" src="/images/image-about-3.png" width={117} height={88} alt="About Me Image"/>
                Crafting Seamless<br/><span className="text-primary-200">High-Performance Web</span><br/>Experiences
            </h3>
        </div>
        <p className="w-249 mx-auto text-neutral-400 text-center">I love turning designs into interactive,
            high-performance websites. With a keen eye for detail and a deep understanding of frontend technologies, I
            create smooth and visually appealing user experiences.</p>
        <div className="absolute left-0 bottom-0 size-11.5 bg-primary-400"></div>
        <div className="absolute left-11.5 bottom-11.5 size-11.5 bg-primary-400"></div>
        <div className="absolute left-0 bottom-23 size-11.5 bg-primary-400"></div>
    </section>;
};

export default About;
