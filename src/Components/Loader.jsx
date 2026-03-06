// src/components/Loader.jsx
import React, { useState, useEffect } from "react";

const Loader = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Hide loader after 3 seconds (or when page is ready)
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    // Optional: Hide when everything is truly loaded
    window.onload = () => setIsLoading(false);

    return () => clearTimeout(timer);
  }, []);

  if (!isLoading) return null; // ← Completely removes from DOM

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-card transition-opacity duration-700">
      <div className="absolute inset-0 bg-black/20" />
      <div className="relative w-15 h-15 perspective-[800px]">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute inset-0 bg-primary rounded-sm origin-left animate-flip"
            style={{ animationDelay: `${i * 0.11}s` }}
          />
        ))}
      </div>
      <p className="absolute bottom-12 text-white/80 text-xl tracking-widest font-light">
        Loading...
      </p>
    </div>
  );
};

export default Loader;
