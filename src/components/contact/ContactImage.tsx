import ContactImageIcon from "@/components/contact/ContactImageIcon";
import ContactImageStatus from "@/components/contact/ContactImageStatus";
import ContactImagesConst from "@/constants/ContactImages";
import Image from "next/image";
import React from "react";


const ContactImage: React.FC = () => {
    return <div className="basis-128.5 relative flex justify-center items-center lg:basis-auto">
        <Image className="mix-blend-luminosity" src="/images/profile-picture.png" width={430} height={560} alt="Profile Picture"/>
        <div className="absolute left-0 top-0 size-full background-100-gradient-linear"></div>
        <div className="absolute top-8/10 lg:top-9/10 flex flex-col gap-4 w-full md:gap-6">
            <div className="flex gap-6 justify-center">
                {ContactImagesConst.map((contactImage, index) =>
                    <ContactImageIcon key={index} alt={contactImage.alt} src={contactImage.src}/>)}
            </div>
            <ContactImageStatus/>
        </div>
    </div>;
};

export default ContactImage;
