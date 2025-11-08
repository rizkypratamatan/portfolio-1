import SectionTitle from "@/components/SectionTitle";
import FaqConst from "@/constants/Faq";
import Image from "next/image";
import React from "react";


const Faq: React.FC = () => {
    return <section className="flex flex-col gap-16 px-32 py-20">
        <SectionTitle title="FAQ" description="Frequently Asked Questions"/>
        <div className="grid grid-cols-2">
            {FaqConst.map((faq, index) =>
                <div key={index} className="faq-item">
                    <div className="faq-container">
                        <div className="flex gap-3">
                            <Image src="/images/icons/icon-list-green.png" width={32} height={32} alt="List Icon"/>
                            <p className="text-2xl font-bold">{faq.question}</p>
                        </div>
                        <p className="font-medium text-neutral-400">{faq.answer}</p>
                    </div>
                </div>)}
        </div>
    </section>;
};

export default Faq;
