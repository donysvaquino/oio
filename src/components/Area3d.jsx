import { lazy, Suspense, useCallback, useState } from "react";
import Button from "./Button";
import img4 from "../assets/img4.webp";
import "../Area3d.css";

const OculosViewer = lazy(() => import("./OculosViewer"));

const stats = [
  ["Sensor", "detecção de obstáculos"],
  ["Som", "aviso sonoro"],
  ["Vibração", "aviso tátil"],
  ["Bengala", "uso combinado"],
];

export default function Area3d() {
  const [ready, setReady] = useState(false);
  const [touched, setTouched] = useState(false);
  const handleReady = useCallback(() => setReady(true), []);
  const handleInteract = useCallback(() => setTouched(true), []);
  return (
    <section className="area3d" id="produto">
      <h2 className="title3D">UM MUNDO MAIS CLARO, COM SOM.</h2>
      <p className="paragrafo">O OIO usa sensores para perceber obstáculos à frente e comunicar alertas por som e vibração. Os óculos complementam o uso da bengala.</p>
      <div className={`oculos3d${ready ? " oculos3d--ready" : ""}`}>
        <img loading="lazy" decoding="async" src={img4} className="oculos3d__fallback" alt={ready ? "" : "Renderização dos óculos OIO: armação preta, lentes escuras e componentes na região frontal."} aria-hidden={ready || undefined} />
        <Suspense fallback={null}><OculosViewer onReady={handleReady} onInteract={handleInteract} /></Suspense>
        <div className={`oculos3d__hint${ready && !touched ? " is-visible" : ""}`} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M7 9 3 12l4 3" className="arrow-l" /><path d="m17 9 4 3-4 3" className="arrow-r" /><path d="M12 20.5c-2.3 0-3.6-1-4.7-2.7L5.4 14.5c-.4-.7.5-1.5 1.2-1l1.4 1V8.2a1.2 1.2 0 0 1 2.4 0V12m0-1.2a1.2 1.2 0 0 1 2.4 0V12m0-.8a1.2 1.2 0 0 1 2.4 0v1.3m0-.5a1.2 1.2 0 0 1 2.4 0v3.2c0 3.2-2.200 5.500-5.500 5.500Z" transform="translate(0 -1.5)" /></svg>
          <span>Arraste para girar</span>
        </div>
      </div>
      <div className="statsArea">{stats.map(([name, detail]) => <div className="stats" key={name}><strong>{name}</strong><p>{detail}</p></div>)}</div>
      <Button href="#especificacoes" />
    </section>
  );
}
