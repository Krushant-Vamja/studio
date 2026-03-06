import React from "react";
import v1 from "../assets/v1.webm";

const Hero = () => {
  return (
    <section className="w-full h-full mt-16 md:mt-0">
      {/* Fullscreen Video Background */}
      <video
        className="w-full md:h-[770px] object-cover"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      >
        <source src={v1} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </section>
  );
};

export default Hero;
