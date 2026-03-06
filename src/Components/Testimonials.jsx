import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";

const testimonials = [
  {
    name: "Aarav & Meher",
    title: "A Magical Experience With Apex Studios",
    text: "From the moment we met the Apex Studios team, we knew we were in the right hands. They captured our wedding with such grace and emotion that every photograph takes us right back to that day.",
    signature: "Aarav & Meher",
  },

  {
    name: "Kunal & Riddhi",
    title: "Beyond Anything We Imagined",
    text: "Apex Studios didn’t just document our wedding — they told our story. Every frame feels alive, full of the love and warmth we felt throughout the celebrations.",
    signature: "Kunal & Riddhi",
  },

  {
    name: "Rohan & Alisha",
    title: "The Perfect Blend of Art & Emotion",
    text: "We wanted timeless, elegant visuals for our big day, and Apex Studios delivered far beyond expectations. Their creativity, patience, and eye for detail left us speechless.",
    signature: "Rohan & Alisha",
  },

  {
    name: "Krish & Tanvi",
    title: "Captured With Heart and Perfection",
    text: "Choosing Apex Studios was the best decision we made for our wedding. Every moment — the laughter, the tears, the small details — was captured so beautifully.",
    signature: "Krish & Tanvi",
  },

  {
    name: "Devansh & Priyal",
    title: "A Team That Truly Understands Love",
    text: "The Apex Studios crew made us feel comfortable and celebrated throughout the process. The final photos and film feel like a dreamy chapter of our lives preserved forever.",
    signature: "Devansh & Priyal",
  },

  {
    name: "Aditya & Myra",
    title: "More Than Photography, It’s Storytelling",
    text: "Apex Studios creates magic! They transformed our wedding moments into visual poetry. Our family and friends still can't stop praising the pictures.",
    signature: "Aditya & Myra",
  },

  {
    name: "Vihaan & Kriti",
    title: "Exceptional Talent and a Warm Approach",
    text: "What we loved most was how naturally the team blended into our events. No forced poses, just authentic moments captured perfectly. Truly professional and incredibly kind.",
    signature: "Vihaan & Kriti",
  },

  {
    name: "Samar & Nisha",
    title: "Memories We Will Cherish Forever",
    text: "Apex Studios gave us the gift of reliving our wedding through breathtaking visuals. Their work carries emotion, elegance, and soul.",
    signature: "Samar & Nisha",
  },

  {
    name: "Arjun & Kavya",
    title: "Absolutely Phenomenal Experience",
    text: "From pre-wedding to the final day, the Apex Studios team exceeded every expectation. Their artistry and dedication are unmatched. We couldn’t have chosen a better team.",
    signature: "Arjun & Kavya",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-card py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          //   navigation
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop={true}
          className="relative"
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <div className="text-center space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-primary">
                  {testimonial.name}
                </h2>
                <p className="text-secondary text-base md:text-lg max-w-3xl mx-auto">
                  {testimonial.title}
                </p>
                <p className="text-secondary text-base md:text-lg max-w-3xl mx-auto leading-relaxed font-light">
                  {testimonial.text}
                </p>
                <p
                  className="text-primary text-4xl"
                  style={{ fontFamily: "'Monsieur La Doulaise', cursive" }}
                >
                  {testimonial.signature}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
