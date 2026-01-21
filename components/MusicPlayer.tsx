"use client";

import { useRef, useState } from "react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(true);

  const toggle = () => {
    if (!audioRef.current) return;
    playing ? audioRef.current.pause() : audioRef.current.play();
    setPlaying(!playing);
  };

  return (
    <div className="fixed top-4 right-4 z-50">
      <audio ref={audioRef} src="/music.mp3" autoPlay loop />
      <button onClick={toggle} className="bg-white p-3 rounded-full shadow">
        {playing ? "🔊" : "🔇"}
      </button>
    </div>
  );
}
