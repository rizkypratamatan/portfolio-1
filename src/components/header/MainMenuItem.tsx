import Link from "next/link";
import React from "react";


type Props = {
    href: string;
    mobile: boolean;
    text: string;
};

const MainMenuItem: React.FC<Props> = ({href, mobile, text}) => {
    const scroll = (id: string) => {
        document.getElementById(id)?.scrollIntoView({behavior: 'smooth'});
    };

    return <li className={`${mobile ? 'flex items-center h-11.5 p-2' : 'p-2'}`}>
        <Link href={href} onClick={() => scroll(href.replace('#', ''))}>{text}</Link></li>;
};

export default MainMenuItem;
