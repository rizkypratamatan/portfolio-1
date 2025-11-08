import Block from "@/components/Block";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import Image from "next/image";
import React from "react";
import {Textarea} from "../ui/textarea";


const Contact: React.FC = () => {
    return <section className="relative flex gap-30.5 px-32 pt-10 pb-30 border-t border-neutral-800">
        <div className="relative">
            <Image src="/images/profile-picture.png" width={430} height={560} alt="Profile Picture"/>
            <div className="absolute left-0 top-0 size-full background-100-gradient-linear"></div>
            <div className="absolute top-9/10 flex flex-col gap-6 w-full">
                <div className="flex gap-6 justify-center">
                    <div className="flex justify-center items-center size-16 border border-neutral-800 rounded-full">
                        <Image src="/images/icons/icon-dribble-white.png" width={38} height={38} alt="Dribble Icon"/>
                    </div>
                    <div className="flex justify-center items-center size-16 border border-neutral-800 rounded-full">
                        <Image src="/images/icons/icon-instagram-white.png" width={38} height={38} alt="Instagram Icon"/>
                    </div>
                    <div className="flex justify-center items-center size-16 border border-neutral-800 rounded-full">
                        <Image src="/images/icons/icon-linkedin-white.png" width={38} height={38} alt="Linkedin Icon"/>
                    </div>
                </div>
                <div className="flex flex-col gap-1">
                    <p className="text-center">{process.env.NEXT_PUBLIC_PROFILE_NAME}</p>
                    <div className="flex gap-3 justify-center items-center">
                        <div className="size-3 bg-primary-200 rounded-full"></div>
                        <p>Available for Work</p>
                    </div>
                </div>
            </div>
        </div>
        <div className="grow flex flex-col gap-12">
            <div className="flex flex-col gap-2">
                <h2 className="text-lg text-primary-200 uppercase">Contact</h2>
                <h3 className="relative leading-15 text-display-2xl font-extrabold uppercase">Let&#39;s Get in
                    Touch</h3>
            </div>
            <form>
                <fieldset className="flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                        <label id="name" className="font-semibold">Name</label>
                        <Input className="h-14 px-4 py-2 border-neutral-800 rounded-2xl" type="text" aria-labelledby="name"/>
                    </div>
                    <div className="flex flex-col gap-2">
                        <label id="email" className="font-semibold">Email</label>
                        <Input className="h-14 px-4 py-2 border-neutral-800 rounded-2xl" type="text" aria-labelledby="email"/>
                    </div>
                    <div className="flex flex-col gap-2">
                        <label id="message" className="font-semibold">Message</label>
                        <Textarea className="h-45 px-4 py-2 border-neutral-800 rounded-2xl resize-none" aria-labelledby="name"/>
                    </div>
                    <Button className="w-full green-light-button">Send Message</Button>
                </fieldset>
            </form>
        </div>
        <Block first="left-0 top-0" second="left-11.5 top-11.5" third="left-23 top-0"/>
        <Block first="right-0 bottom-0" second="right-11.5 bottom-11.5" third="right-23 bottom-0"/>
    </section>;
};

export default Contact;
