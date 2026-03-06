// src/components/VideoCard.jsx
import React, { useState } from "react";
import { Play } from "lucide-react";

// Helper: Extract YouTube ID from any YouTube URL
const getYouTubeID = (url) => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
};

const VideoCard = ({ youtubeUrl, caption }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoId = getYouTubeID(youtubeUrl);

  if (!videoId) {
    return (
      <div className="text-center text-red-500 text-sm">
        Invalid YouTube URL
      </div>
    );
  }

  const thumbnail = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`; // Best quality
  // Fallback if maxres not available: hqdefault.jpg

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden group">
      <div className="relative aspect-video cursor-pointer">
        {isPlaying ? (
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
            title={caption}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        ) : (
          <>
            <img
              src={thumbnail}
              alt={caption}
              className="w-full h-full object-cover transition-transform duration-500"
              onError={(e) => {
                e.target.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`; // Fallback
              }}
            />
            <div
              onClick={() => setIsPlaying(true)}
              className="absolute inset-0 flex items-center justify-center bg-black/10"
            >
              <div className="bg-white/95 rounded-full p-2 shadow-2xl hover:scale-110 transition-transform">
                <Play
                  className="w-5 h-5 md:w-6 md:h-6 text-accent"
                  fill="currentColor"
                />
              </div>
            </div>
          </>
        )}
      </div>

      <p className="text-center text-primary py-1.5 md:py-3 text-sm tracking-wider font-light bg-accent line-clamp-1">
        {caption}
      </p>
    </div>
  );
};

export default VideoCard;
