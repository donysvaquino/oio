import { useEffect, useRef, useState } from "react";
import "./AmbientVideo.css";

export default function AmbientVideo({ src, poster }) {
  const videoRef = useRef(null);
  const [control, setControl] = useState("auto");
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updatePlayback = (visible) => {
      if (!visible || document.hidden || control === "pause") {
        video.pause();
      } else {
        video.play().catch(() => setPlaying(false));
      }
    };

    const observer = new IntersectionObserver(([entry]) => updatePlayback(entry.isIntersecting), { threshold: 0.01 });
    observer.observe(video);
    const visibilityChanged = () => updatePlayback(video.getBoundingClientRect().bottom > 0 && video.getBoundingClientRect().top < innerHeight);
    document.addEventListener("visibilitychange", visibilityChanged);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibilityChanged);
    };
  }, [control, src]);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setControl("play");
      video.play().catch(() => setPlaying(false));
    } else {
      setControl("pause");
      video.pause();
    }
  }

  return (
    <>
      <video ref={videoRef} src={src} poster={poster} preload="metadata" autoPlay muted loop playsInline aria-hidden="true" tabIndex={-1} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button className="ambient-video__toggle" type="button" onClick={togglePlayback} aria-label={playing ? "Pausar vídeo de fundo" : "Reproduzir vídeo de fundo"}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {playing
            ? <path d="M7 5h3v14H7zm7 0h3v14h-3z" fill="currentColor" />
            : <path d="m8 5 11 7-11 7V5Z" fill="currentColor" />}
        </svg>
      </button>
    </>
  );
}
