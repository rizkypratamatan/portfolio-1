"use client";

import {Button} from "@/components/ui/button";
import {
    Dialog, DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog";
import Image from "next/image";
import React from "react";


const Popup: React.FC = () => {
    const [open, setOpen] = React.useState(true);

    return <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="flex flex-col gap-6 w-119.75 px-8 pt-20 pb-8 bg-background-100 border-neutral-800">
            <Image className="absolute left-[calc(50%-4.625rem)] -top-[3.438rem]" src="/images/icons/icon-message-sent-success.png" width={148} height={133} alt="Message Sent Icon"/>
            <DialogHeader className="flex flex-col gap-2">
                <DialogTitle className="leading-8.5 text-xl font-bold text-neutral-25 text-center">Message Sent Successfully</DialogTitle>
                <DialogDescription className="leading-7.5 text-md text-neutral-400 text-center">Thank you for reaching out. I&#39;ll get back to you as soon as possible</DialogDescription>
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
