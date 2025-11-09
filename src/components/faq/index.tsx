import SectionTitle from "@/components/SectionTitle";
import FaqConst from "@/constants/Faq";
import Image from "next/image";
import React from "react";


const Faq: React.FC = () => {
    return <section id="faq" className="flex flex-col gap-6 px-4 py-10 md:gap-16 md:px-32 md:py-20">
        <SectionTitle title="FAQ" description="Frequently Asked Questions"/>
        <div className="grid grid-cols-1 sm:grid-cols-2">
            {FaqConst.map((faq, index) =>
                <div key={index} className="faq-item">
                    <div className="faq-container">
                        <div className="flex gap-3">
                            <Image className="size-6 md:size-8" src="/images/icons/icon-list-green.png" width={32} height={32} alt="List Icon"/>
                            <p className="text-lg font-bold md:text-2xl">{faq.question}</p>
                        </div>
                        <p className="text-sm font-medium text-neutral-400 md:text-base">{faq.answer}</p>
                    </div>
                </div>)}
        </div>
    </section>;
};

export default Faq;
