"use client";

import VideoPlay from "./VideoPlay";
import type { VideoItem } from "@/library/getEventVideos";

function handleVideoMouseMove(e: React.MouseEvent<HTMLDivElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  el.style.transition = "transform 0.1s ease, box-shadow 0.1s ease";
  el.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  el.style.boxShadow = `${-x * 24}px ${-y * 24}px 40px rgba(0,0,0,0.35)`;
}

function handleVideoMouseLeave(e: React.MouseEvent<HTMLDivElement>) {
  const el = e.currentTarget;
  el.style.transition = "transform 0.5s ease, box-shadow 0.5s ease";
  el.style.transform = "";
  el.style.boxShadow = "";
}

export default function VideoGrid({ videos }: { videos: VideoItem[] }) {
  if (videos.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        No videos found.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-8">
      {videos.map((video) => (
        <div
          key={video.id}
          onMouseMove={handleVideoMouseMove}
          onMouseLeave={handleVideoMouseLeave}
          className="aspect-video rounded-xl overflow-hidden shadow-md bg-black will-change-transform"
        >
          <VideoPlay video={video} />
        </div>
      ))}
    </div>
  );
}
