"use client";

import {Button} from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog";
import {useStore} from "@/stores/store";
import {PopupStatus} from "@/types/enums/PopupStatus";
import Image from "next/image";
import React from "react";


const Popup: React.FC = () => {
    const {popupOpen, popupStatus, showPopup} = useStore();

    return <Dialog open={popupOpen} onOpenChange={() => showPopup(!popupOpen, popupStatus)}>
        <DialogContent className="flex flex-col gap-6 w-119.75 px-8 pt-20 pb-8 bg-background-100 border-neutral-800" showCloseButton={false}>
            <Image className="absolute left-1/2 -top-13.75 -translate-x-2/5" src="/images/icons/icon-message-sent-success.png" width={148} height={133} alt="Message Sent Icon"/>
            <DialogHeader className="flex flex-col gap-2">
                <DialogTitle className="leading-8.5 text-lg font-bold text-neutral-25 text-center md:text-xl">
                    {popupStatus == PopupStatus.Success ? 'Message Sent Successfully!' : 'Message not sent!'}
                </DialogTitle>
                <DialogDescription className="leading-7.5 text-sm text-neutral-400 text-center md:text-base">
                    {popupStatus == PopupStatus.Success ? 'Thank you for reaching out. I\'ll get back to you as soon as possible' : 'Something went wrong on our end. Please try again in a moment'}
                </DialogDescription>
            </DialogHeader>
            <DialogFooter>
                <DialogClose asChild>
                    <Button className="w-full uppercase green-light-button">Back to Home</Button>
                </DialogClose>
            </DialogFooter>
        </DialogContent>
    </Dialog>;
};

export default Popup;
