"use client";

import ContactFormHeading from "@/components/contact/ContactFormHeading";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Textarea} from "@/components/ui/textarea";
import useSendMessage from "@/hooks/useSendMessage";
import React from "react";


const ContactForm: React.FC = () => {
    const {register, handleSubmit, errors, onSubmit} = useSendMessage();

    return <div className="grow flex flex-col gap-12">
        <ContactFormHeading/>
        <form className="relative z-10" onSubmit={handleSubmit(onSubmit)}>
            <fieldset className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                    <label id="name" className="text-sm font-semibold md:text-base">Name</label>
                    <Input {...register('name')} className="h-12 px-4 py-2 border-neutral-800 rounded-2xl md:h-14" type="text" aria-labelledby="name"/>
                    {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
                </div>
                <div className="flex flex-col gap-2">
                    <label id="email" className="text-sm font-semibold md:text-base">Email</label>
                    <Input {...register('email')} className="h-12 px-4 py-2 border-neutral-800 rounded-2xl md:h-14" type="text" aria-labelledby="email"/>
                    {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
                </div>
                <div className="flex flex-col gap-2">
                    <label id="message" className="text-sm font-semibold md:text-base">Message</label>
                    <Textarea {...register('message')} className="h-35 px-4 py-2 border-neutral-800 rounded-2xl resize-none md:h-45" aria-labelledby="name"/>
                    {errors.message && <p className="text-sm text-red-500">{errors.message.message}</p>}
                </div>
                <Button className="w-full green-light-button">Send Message</Button>
            </fieldset>
        </form>
    </div>;
};

export default ContactForm;
