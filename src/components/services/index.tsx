import ServiceHeading from "@/components/services/ServiceHeading";
import ServiceItem from "@/components/services/ServiceItem";
import ServicesConst from "@/constants/Services";
import React from "react";


const Services: React.FC = () => {
    return <section className="flex flex-col gap-16 p-30">
        <ServiceHeading/>
        <div className="flex gap-10 justify-between">
            {ServicesConst.map((service, index) =>
                <ServiceItem key={index} number={service.number} heading={service.heading} description={service.description}/>)}
        </div>
    </section>;
};

export default Services;
