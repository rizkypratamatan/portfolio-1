import About from "@/components/about";
import Experiences from "@/components/experiences";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Hero from "@/components/hero";
import Services from "@/components/services";
import Skills from "@/components/skills";
import React, {Fragment} from "react";


const Home: React.FC = () => {
    return <Fragment>
        <Header/>
        <Hero/>
        <Services/>
        <About/>
        <Skills/>
        <Experiences/>
        <Footer/>
    </Fragment>;
};

export default Home;
