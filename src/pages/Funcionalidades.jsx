import compras from "../assets/compras.webp";
import almoco from "../assets/almoco.webp";
import trabalho from "../assets/trabalho.webp";
import img13 from "../assets/img13.webp";
import video3 from "../assets/video3.mp4";
import video3Poster from "../assets/video3-poster.webp";
import video4 from "../assets/video4.mp4";
import ObstacleCards from "../components/ObstacleCards";
import AmbientVideo from "../components/AmbientVideo";
import VideoPlayer from "../components/VideoPlayer";
import {
  Banner,
  Contact,
  Faq,
  MediaPlaceholder,
  ProcessSteps,
  SectionIntro,
} from "../components/shared";
import "./Funcionalidades.css";

const moments = [
  [
    "Nas compras da semana",
    compras,
    "Pessoa com óculos OIO e bengala escolhendo uma maçã em uma feira.",
  ],
  [
    "No almoço",
    almoco,
    "Pessoa com óculos OIO e bengala conversando à mesa de um restaurante.",
  ],
  [
    "No caminho para o trabalho",
    trabalho,
    "Pessoa com óculos OIO e bengala caminhando em uma calçada movimentada.",
  ],
];

export default function Funcionalidades() {
  return (
    <>
      <main id="main-content" aria-labelledby="page-title" tabIndex={-1}>
        <section className="features-hero" data-nav-hero>
          <div>
            <h1 id="page-title">O OIO acompanha o caminho.</h1>
            <p>
              Sensores identificam obstáculos à frente. Alertas sonoros e
              vibratórios ajudam a perceber o que está no caminho.
            </p>
          </div>
          <AmbientVideo src={video3} poster={video3Poster} />
        </section>

        <section className="features-intro">
          <SectionIntro
            title="Do mercado ao caminho para o trabalho"
            description="Em diferentes momentos da rotina, o OIO acrescenta alertas sobre obstáculos à frente ao uso da bengala."
          />
          <div className="container feature-moments">
            {moments.map(([title, image, alt]) => (
              <article key={title}>
                <img loading="lazy" decoding="async" src={image} alt={alt} />
                <h3>{title}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block">
          <SectionIntro
            title="Da detecção ao alerta"
            description="Os sensores enviam sinais ao Arduino Nano, que aciona os avisos por som e vibração quando há um obstáculo à frente."
          />
          <VideoPlayer
            className="feature-wide-media"
            src={video4}
            title="Vídeo sobre a detecção e os alertas do OIO"
          />
        </section>

        <ObstacleCards />

        <section className="section-block">
          <SectionIntro
            title="Um alerta simples, uma resposta imediata"
            description="A sequência ilustra três momentos: o dispositivo detecta, alerta, e a pessoa decide como seguir."
          />
          <ProcessSteps />
        </section>

        <section className="section-block">
          <SectionIntro
            title="Componentes integrados aos óculos"
            description="A armação reúne sensores, alertas e os demais componentes em um formato de óculos para acompanhar o uso diário."
          />
          <MediaPlaceholder
            className="feature-lifestyle-media"
            src={img13}
            alt="Pessoa usando óculos OIO e bengala em uma rua movimentada."
          />
        </section>

        <Faq />
        <Banner />
        <Contact />
      </main>
    </>
  );
}
