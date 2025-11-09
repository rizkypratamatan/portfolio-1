import ServiceHeading from "@/components/services/ServiceHeading";
import ServiceItem from "@/components/services/ServiceItem";
import ServicesConst from "@/constants/Services";
import React from "react";


const Services: React.FC = () => {
    return <section className="flex flex-col gap-16 px-4 py-10 md:p-30">
        <ServiceHeading/>
        <div className="flex flex-col gap-10 justify-between lg:flex-row">
            {ServicesConst.map((service, index) =>
                <ServiceItem key={index} number={service.number} heading={service.heading} description={service.description}/>)}
        </div>
    </section>;
};

export default Services;
