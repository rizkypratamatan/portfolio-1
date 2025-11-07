import PortfolioItem from "@/components/portfolio/PortfolioItem";
import SectionTitle from "@/components/SectionTitle";
import {Button} from "@/components/ui/button";
import PortfolioConst from "@/constants/Portfolio";
import Image from "next/image";
import React from "react";


const Portfolio: React.FC = () => {
    return <section className="flex flex-col gap-16 px-32 py-20">
        <SectionTitle title="Portfolio" description="Selected Work"/>
        <div className="relative grid grid-cols-3 gap-12">
            {PortfolioConst.map((portfolio, index) =>
                <PortfolioItem key={index} name={portfolio.name} description={portfolio.description}>
                    <Image src={portfolio.src} width={600} height={600} alt="Portfolio Thumbnail"/>
                </PortfolioItem>)}
            <Button className="absolute left-[calc(50%-3.125rem)] top-[30%] size-25 bg-neutral-25 text-lg font-bold text-neutral-900 rounded-full uppercase">Visit</Button>
        </div>
    </section>;
};

export default Portfolio;
