import video1 from "./assets/video1.mp4";
import video1Poster from "./assets/video1-poster.webp";
import video2 from "./assets/video2.mp4";
import img1 from "./assets/img1.webp";
import img2 from "./assets/img2.webp";
import img3 from "./assets/img3.webp";
import img6 from "./assets/img6.webp";
import img11 from "./assets/img11.webp";
import img12 from "./assets/img12.webp";
import img14 from "./assets/img14.webp";
import img15 from "./assets/img15.webp";
import Area3d from "./components/Area3d";
import AmbientVideo from "./components/AmbientVideo";
import Slider from "./components/Slider";
import Pessoas from "./components/Pessoas";
import VideoPlayer from "./components/VideoPlayer";
import {
  Banner,
  Contact,
  Faq,
  MediaPlaceholder,
  SectionIntro,
} from "./components/shared";

const components = [
  ["Sensores ultrassônicos HC-SR04", "Identificam obstáculos à frente."],
  ["LEDs RGB", "Sinalizam o funcionamento do dispositivo."],
  ["Arduino Nano", "Processa os sinais dos sensores."],
  ["Buzzers", "Oferecem alertas sonoros."],
  ["Motores de vibração", "Transformam a detecção em um alerta tátil."],
  ["Conexão USB", "Fornece energia ao dispositivo."],
];

const team = [
  ["Caio Laurini", "Documentador"],
  ["Dony Silva", "Programador"],
  ["Enzo Yuri", "Designer"],
  ["Esther Vicente", "Modeladora 3D"],
  ["Julia Alves", "Pesquisadora"],
];

export default function App() {
  return (
    <>
      <main id="main-content" aria-labelledby="page-title" tabIndex={-1}>
        <section className="hero" data-nav-hero>
          <h1 id="page-title" className="visually-hidden">OIO: óculos assistivos para detectar obstáculos</h1>
          <AmbientVideo src={video1} poster={video1Poster} />
        </section>

        <Area3d />

        <section className="section-block section1" id="sobre">
          <SectionIntro
            title="Obstáculos à frente, avisos ao alcance"
            description="O OIO é um modelo de óculos assistivos que identifica obstáculos à frente e comunica avisos por som e vibração. O dispositivo acompanha o uso da bengala."
          />
          <img loading="lazy" decoding="async"
            className="section-media section-media--standard"
            src={img1}
            alt="Pessoa usando óculos escuros em uma rua da cidade."
          />
        </section>

        <section className="section-block section2">
          <SectionIntro
            title="Atenção também ao que está acima do chão"
            description="Placas, galhos e outros objetos suspensos podem ficar fora da área percebida pela bengala. O OIO acrescenta avisos sobre obstáculos à frente, inclusive na altura do corpo e da cabeça."
          />
          <img loading="lazy" decoding="async"
            className="section-media section-media--wide"
            src={img2}
            alt="Mulher usando óculos escuros e bengala branca em uma calçada urbana."
          />
        </section>

        <section className="section-block section3" id="como-funciona">
          <SectionIntro
            title="Como o OIO funciona?"
            description="Sensores ultrassônicos detectam obstáculos à frente. O Arduino Nano processa os sinais e aciona alertas sonoros e vibratórios para que a pessoa decida como prosseguir."
          />
          <img loading="lazy" decoding="async"
            className="section-media section-media--diagram"
            src={img3}
            alt="Ilustração conceitual de uma pessoa com bengala e óculos OIO diante de um obstáculo, com faixas de distância para diferentes intensidades de alerta."
          />
          <p className="section-afterword">O diagrama mostra como a proximidade de um obstáculo pode ser comunicada por alertas. As distâncias na imagem são ilustrativas.</p>
        </section>

        <Slider />
        <Pessoas />

        <section className="section-block" id="visao">
          <SectionIntro
            title="Como o OIO enxerga o mundo"
            description="Uma visualização dos obstáculos que os sensores procuram identificar à frente dos óculos."
          />
          <VideoPlayer className="world-media" src={video2} title="Vídeo demonstrativo de como o OIO percebe obstáculos" />
        </section>

        <section className="section-block" id="arquitetura">
          <SectionIntro
            title="Arquitetura do OIO"
            description="Armação, lentes e componentes do OIO em uma vista separada das partes dos óculos."
          />
          <div className="architecture-media">
            <img loading="lazy" decoding="async"
              src={img11}
              alt="Renderização explodida de óculos pretos, com armação, lentes e componentes separados em camadas."
            />
          </div>
        </section>

        <section className="section-block specs" id="especificacoes">
          <SectionIntro
            title="Componentes do OIO"
            description="As peças utilizadas no OIO e a função de cada uma."
          />
          <div className="specs__table-wrap">
            <table className="specs__table">
              <caption className="visually-hidden">Componentes do OIO e suas funções</caption>
              <thead><tr><th scope="col">Componente</th><th scope="col">Função no OIO</th></tr></thead>
              <tbody>
            {components.map(([name, description]) => (
              <tr key={name}><th scope="row">{name}</th><td>{description}</td></tr>
            ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="section-block cost" id="preco">
          <SectionIntro
            title="Tecnologia assistiva ao alcance de mais pessoas"
            description="O OIO usa componentes acessíveis para unir tecnologia assistiva e custo de produção reduzido."
          />
          <strong className="cost__price">~R$300,00</strong>
          <p>Custo estimado dos materiais do protótipo finalizado; não é preço de venda.</p>
          <div className="cost__details">
            <div className="cost__image">
              <img loading="lazy" decoding="async"
                src={img6}
                alt="Detalhe aproximado da haste preta dos óculos OIO."
              />
            </div>
            <div>
              <h3>Carcaça modelada em 3D</h3>
              <p>
                A modelagem da carcaça define a posição da armação e dos
                componentes eletrônicos dos óculos.
              </p>
            </div>
          </div>
        </section>

        <section className="section-block comparison">
          <SectionIntro
            title="OIO e bengala, juntos no caminho"
            description="A bengala identifica o piso e obstáculos próximos ao chão. O OIO acrescenta avisos para objetos à frente e acima dessa área."
          />
          <div className="comparison__grid">
            <article>
              <MediaPlaceholder
                className="comparison__media"
                src={img15}
                alt="Ilustração de uma pessoa com bengala diante de uma placa suspensa, sem aviso adicional dos óculos."
              />
              <h3>Sem o OIO</h3>
              <p>
                Alguns obstáculos acima da linha da bengala podem passar
                despercebidos.
              </p>
            </article>
            <article>
              <MediaPlaceholder
                className="comparison__media"
                src={img14}
                alt="Ilustração de uma pessoa com bengala e óculos OIO diante de uma placa suspensa; um feixe vermelho representa a detecção."
              />
              <h3>Com o OIO</h3>
              <p>
                O dispositivo acrescenta alertas sobre obstáculos que a bengala
                não alcança.
              </p>
            </article>
          </div>
          <div className="comparison__banner">
            <img loading="lazy" decoding="async" src={img12} alt="Homem usando os óculos OIO em uma rua movimentada." />
            <div>
              <h3>Mais informação para escolher o próximo passo.</h3>
              <p>
                Os alertas do OIO ajudam a perceber objetos suspensos enquanto
                a bengala continua fazendo parte do deslocamento.
              </p>
            </div>
          </div>
        </section>

        <section className="section-block team" id="equipe">
          <SectionIntro
            title="Equipe OIO"
            description="As pessoas por trás da documentação, da programação, do design e da modelagem do OIO."
          />
          <div className="team__grid">
            {team.map(([name, role]) => (
              <article key={role}>
                <MediaPlaceholder />
                <h3>{name}</h3>
                <p>{role}</p>
              </article>
            ))}
          </div>
        </section>

        <Faq />
        <Banner />
        <Contact />
      </main>
    </>
  );
}
