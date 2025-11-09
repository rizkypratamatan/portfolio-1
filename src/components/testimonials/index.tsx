import SectionTitle from "@/components/SectionTitle";
import {Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious} from "@/components/ui/carousel";
import TestimonialsConst from "@/constants/Testimonials";
import Image from "next/image";
import React from "react";


const Testimonials: React.FC = () => {
    return <section className="flex flex-col gap-6 px-4 py-12.5 md:gap-16 md:px-32 md:py-20">
        <SectionTitle title="Testimonials" description="People Says About Me"/>
        <Carousel className="mb-24">
            <CarouselContent>
                {TestimonialsConst.map((testimonials, index) =>
                    <CarouselItem key={index} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {testimonials.map((testimonial, index1) =>
                            <div key={index1} className="flex flex-col gap-3 p-6 border border-neutral-800 rounded-2xxl">
                                <div className="flex justify-between items-center">
                                    <div className="flex flex-col gap-1">
                                        <p className="text-lg font-bold md:text-xl">{testimonial.name}</p>
                                        <p className="font-medium text-neutral-400 md:text-lg">{testimonial.role}</p>
                                    </div>
                                    <Image className="w-auto h-8 md:h-12" src={testimonial.src} width={114} height={48} alt={testimonial.alt}/>
                                </div>
                                <div className="flex">
                                    {Array.from({length: testimonial.rate}).map((_, index) =>
                                        <Image key={index} className="size-5 md:size-8" src="/images/icons/icon-star-yellow.png" width={32} height={32} alt="Star Icon"/>
                                    )}
                                </div>
                                <p className="font-medium text-neutral-25 md:text-lg">{testimonial.text}</p>
                            </div>)}
                    </CarouselItem>)}
            </CarouselContent>
            <CarouselPrevious/>
            <CarouselNext/>
        </Carousel>
    </section>;
};

export default Testimonials;
