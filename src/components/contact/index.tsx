import Block from "@/components/Block";
import ContactForm from "@/components/contact/ContactForm";
import ContactImage from "@/components/contact/ContactImage";
import Providers from "@/providers";
import React from "react";


const Contact: React.FC = () => {
    return <section id="contact" className="relative flex flex-col gap-30.5 px-4 py-10 border-t border-neutral-800 lg:flex-row md:px-32 md:pt-10 md:pb-30">
        <ContactImage/>
        <Providers>
            <ContactForm/>
        </Providers>
        <Block first="left-0 top-0" second="left-11.5 top-11.5" third="left-23 top-0"/>
        <Block first="right-0 bottom-0" second="right-11.5 bottom-11.5" third="right-23 bottom-0"/>
    </section>;
};

export default Contact;
