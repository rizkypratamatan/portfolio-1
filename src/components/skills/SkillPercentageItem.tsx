"use client";

import {MotionValue} from "motion";
import {motion, useScroll, useTransform} from "motion/react";
import React, {RefObject, useRef} from "react";


type Props = {
    name: string;
    percentage: number;
};

const SkillPercentageItem: React.FC<Props> = ({name, percentage}) => {
    const ref: RefObject<null> = useRef(null);
    const {scrollYProgress} = useScroll({target: ref, offset: ['0 1', '1.2 1'],});

    const scaleX: MotionValue<number> = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return <div className="flex gap-6 items-center">
        <div className="grow relative">
            <div className="absolute top-1/2 -z-10 w-full border-b border-neutral-800"></div>
            <motion.div ref={ref} transition={{
                delay: 10,
                duration: 10,
                ease: 'easeOut'
            }} className="relative h-10 bg-primary-300 rounded-xl overflow-hidden md:h-16 md:rounded-2xxl" style={{
                scaleX,
                transformOrigin: "left",
                width: `${percentage}%`
            }}>
                {Array.from({length: 50}).map((_, index) =>
                    <div key={index} className="absolute -top-1/20 h-11/10 border-r border-neutral-25/10 -rotate-25" style={{left: `${index}rem`}}></div>)}
                <p className="px-4 leading-10 text-sm font-semibold md:px-6 md:leading-16 md:text-lg">{name}</p>
            </motion.div>
        </div>
        <p className="basis-10.75 xl:basis-27.75">{percentage}%</p>
    </div>;
};

export default SkillPercentageItem;
