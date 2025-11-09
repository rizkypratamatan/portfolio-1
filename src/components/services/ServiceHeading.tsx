import React from "react";


const ServiceHeading: React.FC = () => {
    return <div className="flex flex-col gap-4 justify-between lg:flex-row lg:items-center">
        <div className="flex flex-col gap-2 lg:basis-127">
            <h2 className="text-primary-200 uppercase lg:text-lg">Service</h2>
            <p className="leading-11.5 text-display-xl font-extrabold uppercase lg:leading-12 lg:text-display-2xl">My
                Service Expertise</p>
        </div>
        <h3 className="text-neutral-400 lg:basis-126 lg:text-xl">Creating modern, intuitive, and visually consistent web
            experiences that align with industry trends and user expectations.</h3>
    </div>;
};

export default ServiceHeading;
