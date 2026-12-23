"use client";
import React, { useState } from "react";
import { Play, Pause } from "lucide-react";

const MusicButton: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      void audio.play().catch((error: unknown) => {
        console.error("Unable to play music.", error);
      });
    } else {
      audio.pause();
    }
  };

  return (
    <div className="fixed right-8 top-20 z-40 flex animate-fade items-center gap-3 rounded-full border border-border bg-surface/80 px-3 py-2 backdrop-blur hover:border-accent-secondary hover:shadow-[0_8px_30px_-8px_rgb(var(--shadow-glow)/0.33)]">
      <button
        onClick={togglePlayPause}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/15 text-accent transition-colors hover:bg-accent/25"
      >
        {isPlaying ? <Pause size={14} /> : <Play size={14} />}
      </button>

      <p className="font-mono text-xs text-text-muted">lofi serendipity</p>

      <audio
        ref={audioRef}
        src="/btsserendipitylofi.mp3"
        loop
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
    </div>
  );
};

export default MusicButton;
