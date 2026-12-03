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
  const handleReady = useCallback(() => setReady(true), []);
  return (
    <section className="area3d" id="produto">
      <h2 className="title3D">UM MUNDO MAIS CLARO, COM SOM.</h2>
      <p className="paragrafo">O OIO usa sensores para perceber obstáculos à frente e comunicar alertas por som e vibração. Os óculos complementam o uso da bengala.</p>
      <div className={`oculos3d${ready ? " oculos3d--ready" : ""}`}>
        <img loading="lazy" decoding="async" src={img4} className="oculos3d__fallback" alt={ready ? "" : "Renderização dos óculos OIO: armação preta, lentes escuras e componentes na região frontal."} aria-hidden={ready || undefined} />
        <Suspense fallback={null}><OculosViewer onReady={handleReady} /></Suspense>
      </div>
      <div className="statsArea">{stats.map(([name, detail]) => <div className="stats" key={name}><strong>{name}</strong><p>{detail}</p></div>)}</div>
      <Button href="#especificacoes" />
    </section>
  );
}
