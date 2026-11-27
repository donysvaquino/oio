import { useEffect, useRef, useState } from "react";
import "./VideoPlayer.css";

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);
  return `${minutes}:${String(remaining).padStart(2, "0")}`;
}

function Icon({ name }) {
  const paths = {
    play: <path d="m8 5 11 7-11 7V5Z" fill="currentColor" />,
    pause: <><path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor" /></>,
    volume: <><path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor" /><path d="M16 9a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></>,
    muted: <><path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor" /><path d="m16 9 5 6m0-6-5 6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></>,
    fullscreen: <path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />,
  };

  return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>;
}

export default function VideoPlayer({ src, className = "", title = "Vídeo demonstrativo do OIO" }) {
  const playerRef = useRef(null);
  const videoRef = useRef(null);
  const userPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const player = playerRef.current;
    const video = videoRef.current;
    if (!player || !video) return;
    if (reducedMotion) video.pause();

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
      else if (!reducedMotion && !userPausedRef.current && video.currentTime === 0) video.play().catch(() => setIsPlaying(false));
    }, { threshold: 0.01 });
    observer.observe(player);

    const pauseWhenHidden = () => {
      if (document.hidden) video.pause();
    };
    document.addEventListener("visibilitychange", pauseWhenHidden);
    const fullscreenChanged = () => setIsFullscreen(document.fullscreenElement === player);
    document.addEventListener("fullscreenchange", fullscreenChanged);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", pauseWhenHidden);
      document.removeEventListener("fullscreenchange", fullscreenChanged);
    };
  }, [src, reducedMotion]);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      video.play().catch(() => setIsPlaying(false));
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  }

  function toggleSound() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  }

  function seek(event) {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = Number(event.target.value);
    setCurrentTime(video.currentTime);
  }

  async function toggleFullscreen() {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await playerRef.current?.requestFullscreen();
  }

  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className={`video-player ${className}`.trim()} ref={playerRef} role="group" aria-label={title}>
      <video
        ref={videoRef}
        src={src}
        loop
        muted
        playsInline
        preload="metadata"
        aria-label={title}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
      />
      <button className="video-player__surface" type="button" onClick={togglePlayback} aria-label={isPlaying ? "Pausar vídeo" : "Reproduzir vídeo"}>
        {!isPlaying && <span className="video-player__center" aria-hidden="true"><Icon name="play" /></span>}
        <span className="video-player__control-play" aria-hidden="true"><Icon name={isPlaying ? "pause" : "play"} /></span>
      </button>
      <div className="video-player__controls">
        <span className="video-player__play-space" aria-hidden="true" />
        <span className="video-player__time">{formatTime(currentTime)} / {formatTime(duration)}</span>
        <input
          className="video-player__progress"
          type="range"
          min="0"
          max={duration || 0}
          step="0.1"
          value={Math.min(currentTime, duration || 0)}
          onChange={seek}
          aria-label="Posição do vídeo"
          aria-valuetext={`${formatTime(currentTime)} de ${formatTime(duration)}`}
          style={{ "--progress": `${progress}%` }}
        />
        <button type="button" onClick={toggleSound} aria-label={isMuted ? "Ativar som" : "Desativar som"}><Icon name={isMuted ? "muted" : "volume"} /></button>
        <button type="button" onClick={toggleFullscreen} aria-label={isFullscreen ? "Sair da tela cheia" : "Tela cheia"}><Icon name="fullscreen" /></button>
      </div>
    </div>
  );
}
