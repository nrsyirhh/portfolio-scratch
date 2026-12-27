import { useEffect, useRef, useState } from "react";

export default function MusicPlayer({ src = "/media/bgm.mp3" }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.loop = true;
    audio.volume = 0.25;

    let unlocked = false;
    const tryAutoplay = async () => {
      if (unlocked) return;
      try {
        await audio.play();
        unlocked = true;
        setPlaying(true);
        removeListeners();
      } catch {
        // Still blocked; keep waiting for a user gesture
      }
    };

    const removeListeners = () => {
      window.removeEventListener("pointerdown", tryAutoplay);
      window.removeEventListener("keydown", tryAutoplay);
    };

    // Attempt immediately, then fall back to first interaction
    tryAutoplay();
    window.addEventListener("pointerdown", tryAutoplay, { passive: true });
    window.addEventListener("keydown", tryAutoplay);

    return () => {
      removeListeners();
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  return (
    <div className="music-widget">
      <audio ref={audioRef} src={src} preload="metadata" />
      <button type="button" onClick={togglePlay} aria-pressed={playing}>
        {playing ? "Pause Music" : "Play Music"}
      </button>
    </div>
  );
}
