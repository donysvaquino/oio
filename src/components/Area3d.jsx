import Button from "./Button";
import img4 from "../assets/img4.webp";
import "../Area3d.css";

const stats = [
  ["Sensor", "detecção de obstáculos"],
  ["Som", "aviso sonoro"],
  ["Vibração", "aviso tátil"],
  ["Bengala", "uso combinado"],
];

export default function Area3d() {
  return (
    <section className="area3d" id="produto">
      <h2 className="title3D">UM MUNDO MAIS CLARO, COM SOM.</h2>
      <p className="paragrafo">O OIO usa sensores para perceber obstáculos à frente e comunicar alertas por som e vibração. O protótipo foi concebido como complemento da bengala.</p>
      <img loading="lazy" decoding="async" src={img4} className="oculos3d" alt="Renderização dos óculos OIO: armação preta, lentes escuras e componentes na região frontal." />
      <div className="statsArea">{stats.map(([name, detail]) => <div className="stats" key={name}><strong>{name}</strong><p>{detail}</p></div>)}</div>
      <Button href="#especificacoes" />
    </section>
  );
}
