import React from "react";
import Masthead from "../components/Masthead";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Projects from "../components/Projects";
import About from "../components/About";
import Academics from "../components/Academics";
import Roadmap from "../components/Roadmap";
import Reading from "../components/Reading";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <main className="relative min-h-screen paper-tex text-ink">
      <Masthead />
      <Hero />
      <Marquee />
      <Projects />
      <About />
      <Academics />
      <Roadmap />
      <Reading />
      <Contact />
      <Footer />
    </main>
  );
};

export default Home;
