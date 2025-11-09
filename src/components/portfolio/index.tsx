import PortfolioItem from "@/components/portfolio/PortfolioItem";
import SectionTitle from "@/components/SectionTitle";
import {Button} from "@/components/ui/button";
import PortfolioConst from "@/constants/Portfolio";
import Image from "next/image";
import React from "react";


const Portfolio: React.FC = () => {
    return <section id="projects" className="flex flex-col gap-6 px-4 py-12.5 md:gap-16 md:px-32 md:py-20">
        <SectionTitle title="Portfolio" description="Selected Work"/>
        <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3">
            {PortfolioConst.map((portfolio, index) =>
                <PortfolioItem key={index} name={portfolio.name} description={portfolio.description}>
                    <Image src={portfolio.src} width={600} height={600} alt="Portfolio Thumbnail"/>
                </PortfolioItem>)}
            <Button className="hidden absolute left-1/2 top-[30%] size-25 bg-[#fdfdfd] text-lg font-bold text-neutral-900 rounded-full uppercase -translate-x-1/2 dark:bg-neutral-25 md:block">Visit</Button>
        </div>
    </section>;
};

export default Portfolio;
