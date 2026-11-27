import { useEffect, useState } from "react";
import logo from "../assets/oio-logo.webp";
import "./LoadingScreen.css";

export default function LoadingScreen() {
  const [phase, setPhase] = useState("loading");

  useEffect(() => {
    let active = true;
    let started = false;
    let brandTimer;
    let exitTimer;
    const timeout = setTimeout(showBrand, 2600);

    function showBrand() {
      if (!active || started) return;
      started = true;
      clearTimeout(timeout);
      setPhase("brand");
      brandTimer = setTimeout(() => setPhase("exit"), 550);
      exitTimer = setTimeout(() => setPhase("done"), 950);
    }

    const pageLoaded = document.readyState === "complete"
      ? Promise.resolve()
      : new Promise((resolve) => window.addEventListener("load", resolve, { once: true }));
    const minimumTime = new Promise((resolve) => setTimeout(resolve, 650));
    Promise.all([pageLoaded, document.fonts?.ready ?? Promise.resolve(), minimumTime]).then(showBrand);

    return () => {
      active = false;
      clearTimeout(timeout);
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
