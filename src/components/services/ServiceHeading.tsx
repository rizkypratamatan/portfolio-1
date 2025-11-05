import React from "react";


const ServiceHeading: React.FC = () => {
    return <div className="flex justify-between items-center">
        <div className="basis-127 flex flex-col gap-2">
            <h2 className="text-lg text-primary-200 uppercase">Service</h2>
            <p className="text-display-2xl font-extrabold uppercase">My Service Expertise</p>
        </div>
        <h3 className="basis-126 text-xl text-neutral-400">Creating modern, intuitive, and visually consistent web
            experiences that align with industry trends and user expectations.</h3>
    </div>;
};

export default ServiceHeading;
