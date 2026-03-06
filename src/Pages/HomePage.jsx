import React from "react";
import Hero from "../Components/Hero";
import About from "../Components/About";
import BackgroundImg from "../Components/BackgroundImg";
import YearofLove from "../Components/YearofLove";
import LoveinMotion from "../Components/LoveinMotion";
import Instagram from "../Components/Instagram";
import Testimonials from "../Components/Testimonials";
import bg2 from "../assets/bg2.webp";
import bg1 from "../assets/bg1.webp";

const HomePage = () => {
  return (
    <div>
      <Hero />
      <About />
      <BackgroundImg Image={bg1} />
      <YearofLove />
      <Testimonials />
      <LoveinMotion />
      <BackgroundImg Image={bg2} />
      <Instagram />
    </div>
  );
};

export default HomePage;
