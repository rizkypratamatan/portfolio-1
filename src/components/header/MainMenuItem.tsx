import Link from "next/link";
import React from "react";


type Props = {
    href: string;
    text: string;
};

const MainMenuItem: React.FC<Props> = ({href, text}) => {
    return <li className="p-2"><Link href={href}>{text}</Link></li>;
};

export default MainMenuItem;
