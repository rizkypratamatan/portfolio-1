"use client";

import {useStore} from "@/stores/store";
import Image from "next/image";
import React from "react";


type Props = {
    alt: string;
    src: string;
};

const ContactImageIcon: React.FC<Props> = ({alt, src}) => {
    const {dark} = useStore();

    return <div className="flex justify-center items-center size-12 border border-neutral-800 rounded-full md:size-16">
        <Image className="size-6 md:size-8.5" src={dark ? src : src.replace('white', 'black')} width={38} height={38} alt={alt}/>
    </div>
};

export default ContactImageIcon;
