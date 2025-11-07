import About from "@/components/about";
import Experiences from "@/components/experiences";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Hero from "@/components/hero";
import Portfolio from "@/components/portfolio";
import Services from "@/components/services";
import Skills from "@/components/skills";
import Works from "@/components/works";
import React, {Fragment} from "react";


const Home: React.FC = () => {
    return <Fragment>
        <Header/>
        <Hero/>
        <Services/>
        <About/>
        <Skills/>
        <Works/>
        <Experiences/>
        <Portfolio/>
        <Footer/>
    </Fragment>;
};

export default Home;
