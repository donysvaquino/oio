import teto from "../assets/teto.webp";
import placa from "../assets/placa.webp";
import galho from "../assets/galho.webp";
import obstrucao from "../assets/obstrucao_suspensa.webp";
import { SectionIntro } from "./shared";
import "./ObstacleCards.css";

const obstacles = [
  ["Tetos baixos", "Um teto rebaixado pode ficar acima da área que a bengala examina.", teto, "Teto baixo com faixa amarela e preta sobre uma passagem com piso tátil."],
  ["Placas mal-posicionadas", "Placas projetadas sobre a calçada podem ocupar a altura da cabeça.", placa, "Placa de café projetada sobre a calçada, à altura de quem passa."],
  ["Galhos caídos", "Galhos baixos também podem atravessar o caminho sem tocar o chão.", galho, "Galho de árvore baixo atravessando uma calçada."],
  ["Obstruções suspensas", "Objetos pendurados podem estar fora do alcance da bengala.", obstrucao, "Cesto de flores suspenso ao lado de uma passagem."],
];

export default function ObstacleCards() {
  return (
    <section className="obstacles section-block">
      <SectionIntro
        title="Ele percebe o que a bengala não alcança"
        description="Os alertas do OIO acrescentam informação sobre obstáculos suspensos e na altura da cabeça ao uso da bengala."
      />
      <div className="obstacles__grid container">
        {obstacles.map(([title, description, image, alt]) => (
          <article className="obstacles__card" key={title}>
            <div className="obstacles__image">
              <img loading="lazy" decoding="async" src={image} alt={alt} />
              <h3>{title}</h3>
            </div>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
