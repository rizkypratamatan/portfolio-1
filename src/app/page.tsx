"use client";

import Footer from "@/components/footer";
import Header from "@/components/header";
import Hero from "@/components/hero";
import {motion, useScroll} from "motion/react"
import React from "react";


const Home: React.FC = () => {
    const {scrollY} = useScroll();

    return <motion.div>
        <Header/>
        <Hero/>
        <Footer/>
    </motion.div>;
};

export default Home;
