// src/components/LoveinMotion.jsx
import React from "react";
import VideoCard from "./VideoCard";

const LoveinMotion = () => {
  const videos = [
    {
      youtubeUrl: "https://youtu.be/Q7-Giw0P480?si=gq9o8IvkIB0ExuNY", // Paste real link
      caption: "Brianna & Eddie",
    },
    {
      youtubeUrl: "https://youtu.be/AA83q50lm_g?si=WWJYVMI7xaLQ2F3b", // Short link also works
      caption: "Abby & Shay",
    },
    {
      youtubeUrl: "https://youtu.be/G97_bFgY0No?si=8AGBnwL-V0OktiWM", // Paste real link
      caption: "Dallin & Morgan",
    },
    {
      youtubeUrl: "https://youtu.be/JDPgOCZLPP0?si=Y8Nb_lckGgepoRNX", // Short link also works
      caption: "Sarah & Yianni",
    },
    {
      youtubeUrl: "https://youtu.be/rYbNBMdcyB4?si=J6mBr5-ZoQQiy1JF", // Paste real link
      caption: "Macie & Isaac",
    },
    {
      youtubeUrl: "https://youtu.be/tCgmiaWpZKQ?si=YzVAaMSfvX7LvgtJ", // Short link also works
      caption: "Erica & Jace",
    },
    // Add more easily!
  ];

  return (
    <section className="bg-primary py-10 md:py-16 max-w-7xl mx-auto px-4">
      <div className="text-center">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-primary mb-8">
          Love in Motion
        </h2>
        <p className="max-w-4xl mx-auto text-secondary text-lg md:text-xl leading-relaxed mb-20 font-light">
          Every frame we craft is a celebration of movement, emotion, and
          memory. From the quiet anticipation captured before the vows to the
          heartfelt energy of the wedding day, our films are designed to feel
          personal and powerful. Whether it is a short teaser or a full
          cinematic journey, each story is woven with intention, rhythm, and
          heart. We do not just document events, we create films that let you
          relive the feeling, the laughter, the glances, and the love, over and
          over again. This is your story, beautifully in motion.
        </p>

        {/* Responsive Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-2 gap-3 md:gap-6 lg:gap-12 max-w-5xl mx-auto">
          {videos.map((video, index) => (
            <VideoCard
              key={index}
              youtubeUrl={video.youtubeUrl}
              caption={video.caption}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LoveinMotion;
