// src/components/Instagram.jsx
import React from "react";
import { Play, Copy } from "lucide-react";
import i2 from "../assets/i2.webp";
import i3 from "../assets/i3.webp";
import i4 from "../assets/i4.webm";

// Helper: Extract shortcode (post ID) from Instagram URL
const getShortcode = (url) => {
  const match = url.match(/(?:instagram\.com\/(?:p|reel)\/)([\w-]+)/);
  return match ? match[1] : null;
};

const Instagram = () => {
  const profileUrl = "https://www.instagram.com/runawayvows/";

  // Just paste your real Instagram links here
  const posts = [
    { type: "image", src: i2 },
    { type: "video", src: i4 },
    { type: "image", src: i3 },
    { type: "image", src: i2 },
    { type: "video", src: i4 },
    { type: "image", src: i3 },
    { type: "image", src: i2 },
    { type: "video", src: i4 },
    { type: "image", src: i3 },
  ];
  const openLink = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="bg-card py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-4xl md:text-5xl font-bold tracking-tight text-primary mb-12 uppercase">
          Instagram
        </h2>

        {/* Profile Header */}
        <div className="flex flex-col items-center space-y-4 mb-16">
          <button
            onClick={() => openLink(profileUrl)}
            className="group flex items-center space-x-3 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-md">
              <span className="text-primary text-xl font-bold">M</span>
            </div>
            <span className="text-primary text-xl font-medium group-hover:text-accent transition-colors">
              @apexstudios.in
            </span>
          </button>
          <p className="text-center text-secondary text-sm md:text-base max-w-2xl">
            Fine Art Photographers & Filmmakers based in Surat, India. Available
            Worldwide.
          </p>
        </div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-3 gap-1 md:gap-3">
          {posts.map((post, index) => (
            <div
              key={index}
              className="relative aspect-[4/5] overflow-hidden group bg-primary/20"
            >
              {post.type === "image" ? (
                <img
                  src={post.src}
                  alt={`Instagram ${index}`}
                  className="w-full h-full object-cover transition-transform duration-300"
                  loading="lazy"
                />
              ) : (
                <video
                  src={post.src}
                  className="w-full h-full object-cover"
                  muted
                  autoPlay
                  loop
                  playsInline
                />
              )}

              {/* Video Play Icon */}
              {post.type === "video" && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 pointer-events-none">
                  {/* <Play
                    className="md:w-12 md:h-12 w-6 h-6 text-white"
                    fill="white"
                  /> */}
                </div>
              )}

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Instagram;
