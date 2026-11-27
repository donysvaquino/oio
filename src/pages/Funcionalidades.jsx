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
            <h1 id="page-title">A mesma rotina, porém melhor.</h1>
            <p>
              Uma proposta de apoio para perceber obstáculos e seguir o caminho
              com mais informação.
            </p>
          </div>
          <AmbientVideo src={video3} poster={video3Poster} />
        </section>

        <section className="features-intro">
          <SectionIntro
            title="O OIO habita nos detalhes do dia a dia"
            description="Da feira ao trajeto para o trabalho, o OIO foi pensado para acompanhar diferentes momentos da rotina, junto com a bengala."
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
            title="Segurança e confiança"
            description="O protótipo combina detecção de obstáculos com avisos sonoros e táteis. O vídeo a seguir apresenta visualmente a proposta."
          />
          <VideoPlayer
            className="feature-wide-media"
            src={video4}
            title="Vídeo de demonstração da proposta de segurança do OIO"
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
            title="Feito para desaparecer no dia a dia"
            description="O desenho dos óculos busca combinar os componentes do protótipo com uma aparência familiar para uso cotidiano."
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
