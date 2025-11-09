import React from "react";


const ContactImageStatus: React.FC = () => {
    return <div className="flex flex-col gap-1">
        <p className="text-center">{process.env.NEXT_PUBLIC_PROFILE_NAME}</p>
        <div className="flex gap-3 justify-center items-center">
            <div className="size-3 bg-primary-200 rounded-full"></div>
            <p>Available for Work</p>
        </div>
    </div>;
};

export default ContactImageStatus;
