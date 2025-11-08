import About from "@/components/about";
import Contact from "@/components/contact";
import Experiences from "@/components/experiences";
import Faq from "@/components/faq";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Hero from "@/components/hero";
import Popup from "@/components/Popup";
import Portfolio from "@/components/portfolio";
import Services from "@/components/services";
import Skills from "@/components/skills";
import Testimonials from "@/components/testimonials";
import Works from "@/components/works";
import React, {Fragment} from "react";


const Home: React.FC = () => {
    return <Fragment>
        <Popup/>
        <Header/>
        <Hero/>
        <Services/>
        <About/>
        <Skills/>
        <Works/>
        <Experiences/>
        <Portfolio/>
        <Testimonials/>
        <Faq/>
        <Contact/>
        <Footer/>
    </Fragment>;
};

export default Home;
