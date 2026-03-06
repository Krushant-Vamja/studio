// src/components/About.jsx
import React from "react";
import aboutImg from "../assets/aboutimg.webp"; // ← Replace with your real image

const About = () => {
  return (
    <section className="bg-primary py-10">
      <div className="max-w-7xl mx-auto lg:px-12">
        {/* GRID LAYOUT – Exact match to your image */}
        <div className="flex items-center justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 xl:gap-10">
            {/* LEFT: Big Title – spans 4 columns */}
            <div className="lg:col-span-1 order-1 lg:order-none flex justify-center">
              <h1 className="font-serif text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl leading-[0.85] tracking-tight">
                DIRECTED <span className="text-accent">BY</span>
                <br />
                LOVE
                <br />
                CAPTURED <span className="text-accent">BY</span>
                <br />
                APEX STUDIOS
              </h1>
            </div>

            {/* CENTER: Image – spans 4 columns */}
            <div className="lg:col-span-1 order-2 lg:order-none justify-items-center">
              {/* <div className=" overflow-hidden shadow-lg"> */}
              <img
                src={aboutImg}
                alt="Moonlight Pictures"
                className="w-80 h-120 lg:w-90 lg:h-120 xl:w-145 xl:h-180 object-cover"
              />
              {/* </div> */}
            </div>

            {/* RIGHT: Description Text – spans 4 columns */}
            <div className="lg:col-span-1 order-3 lg:order-none text-primary text-sm md:text-base leading-relaxed tracking-wide space-y-5 font-light flex items-end">
              <p>
                APEX Studios is a reflection of everything we stand for, a
                passion project turned purpose, built on the belief that love
                deserves to be documented with truth, elegance, and emotion.
                Since 2025, we have been crafting timeless wedding films and
                photographs that do more than just capture moments; they hold
                the essence of a day that can never be repeated.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
