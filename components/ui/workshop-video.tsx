"use client";

import { cn } from "@/lib/utils";
import heroVideo from "@/assets/videos/hero-background.mp4";
import exerciseVideo from "@/assets/videos/exercise-polished.mp4";
import audienceVideo from "@/assets/videos/audience-polished.mp4";
import speakerVideo from "@/assets/videos/speaker-intro-film.mp4";

const videos = {
  hero: heroVideo,
  exercise: exerciseVideo,
  audience: audienceVideo,
  speaker: speakerVideo,
};

interface WorkshopVideoProps {
  className?: string;
  clip: keyof typeof videos;
  poster: string;
  label?: string;
}

export default function WorkshopVideo({ className, clip, poster, label }: WorkshopVideoProps) {
  return (
    <video
      className={cn(className)}
      poster={poster}
      src={videos[clip]}
      preload="none"
      autoPlay
      muted
      loop
      playsInline
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
