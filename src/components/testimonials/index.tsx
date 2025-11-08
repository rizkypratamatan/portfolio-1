import SectionTitle from "@/components/SectionTitle";
import {Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious} from "@/components/ui/carousel";
import TestimonialsConst from "@/constants/Testimonials";
import Image from "next/image";
import React from "react";


const Testimonials: React.FC = () => {
    return <section className="flex flex-col gap-16 px-32 py-20">
        <SectionTitle title="Testimonials" description="People Says About Me"/>
        <Carousel className="mb-24">
            <CarouselContent>
                {TestimonialsConst.map((testimonials, index) =>
                    <CarouselItem key={index} className="grid grid-cols-2 gap-6">
                        {testimonials.map((testimonial, index1) =>
                            <div key={index1} className="flex flex-col gap-3 p-6 border border-neutral-800 rounded-2xxl">
                                <div className="flex justify-between items-center">
                                    <div className="flex flex-col gap-1">
                                        <p className="text-xl font-bold">{testimonial.name}</p>
                                        <p className="text-lg font-medium text-neutral-400">{testimonial.role}</p>
                                    </div>
                                    <Image src={testimonial.src} width={114} height={48} alt={testimonial.alt}/>
                                </div>
                                <div className="flex">
                                    {Array.from({length: testimonial.rate}).map((_, index) =>
                                        <Image key={index} src="/images/icons/icon-star-yellow.png" width={32} height={32} alt="Star Icon"/>
                                    )}
                                </div>
                                <p className="text-lg font-medium text-neutral-25">{testimonial.text}</p>
                            </div>)}
                    </CarouselItem>)}
            </CarouselContent>
            <CarouselPrevious/>
            <CarouselNext/>
        </Carousel>
    </section>;
};

export default Testimonials;
