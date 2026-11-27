import { useEffect, useState } from "react";
import logo from "../assets/oio-logo.webp";
import "./LoadingScreen.css";

export default function LoadingScreen() {
  const [phase, setPhase] = useState("loading");

  useEffect(() => {
    let active = true;
    let brandTimer;
    let exitTimer;
    let removeVideoListeners = () => {};
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minimumTime = new Promise((resolve) => setTimeout(resolve, reducedMotion ? 0 : 1700));
    const heroVideo = document.querySelector("[data-nav-hero] video");
    const heroReady = !heroVideo || heroVideo.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA || heroVideo.error
      ? Promise.resolve()
      : new Promise((resolve) => {
        const finish = () => {
          heroVideo.removeEventListener("loadeddata", finish);
          heroVideo.removeEventListener("error", finish);
          resolve();
        };
        heroVideo.addEventListener("loadeddata", finish);
        heroVideo.addEventListener("error", finish);
        if (heroVideo.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA || heroVideo.error) finish();
        removeVideoListeners = () => {
          heroVideo.removeEventListener("loadeddata", finish);
          heroVideo.removeEventListener("error", finish);
        };
      });

    Promise.all([minimumTime, document.fonts?.ready ?? Promise.resolve(), heroReady]).then(() => {
      if (!active) return;
      setPhase("brand");
      brandTimer = setTimeout(() => setPhase("exit"), reducedMotion ? 0 : 700);
      exitTimer = setTimeout(() => setPhase("done"), reducedMotion ? 0 : 1450);
    });

    return () => {
      active = false;
      removeVideoListeners();
      clearTimeout(brandTimer);
      clearTimeout(exitTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div className={`loading-screen loading-screen--${phase}`} role="status" aria-live="polite">
      <span className="visually-hidden">Carregando OIO</span>
      <div className="loading-screen__mark" aria-hidden="true">
        <span className="loading-screen__dots"><i /><i /><i /></span>
        <img src={logo} alt="" />
      </div>
    </div>
  );
}
