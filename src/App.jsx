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
  ["Alimentação", "O protótipo atual recebe energia por conexão USB."],
];

const team = [
  ["Caio Laurini", "Documentador"],
  ["Dony Silva", "Programador"],
  ["Enzo Yuri", "Designer"],
  ["Esther Vicente", "Modeladora 3D"],
  ["Equipe de pesquisa", "Pesquisa"],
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
            title="Supere as limitações, expanda sua visão"
            description="O OIO é um protótipo de óculos assistivos que procura obstáculos à frente e comunica avisos por som e vibração. Ele foi pensado para ser usado junto com a bengala."
          />
          <img loading="lazy" decoding="async"
            className="section-media section-media--standard"
            src={img1}
            alt="Pessoa usando óculos escuros em uma rua da cidade."
          />
        </section>

        <section className="section-block section2">
          <SectionIntro
            title="Projetado para aumentar sua independência"
            description="A proposta acrescenta informações sobre objetos suspensos e obstáculos na altura do corpo e da cabeça. Assim, a pessoa pode avaliar o ambiente com o apoio de mais um recurso."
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
            description="Sensores do protótipo detectam obstáculos à frente. O sistema processa os sinais e emite alertas sonoros e vibratórios para que a pessoa decida como prosseguir."
          />
          <img loading="lazy" decoding="async"
            className="section-media section-media--diagram"
            src={img3}
            alt="Ilustração conceitual de uma pessoa com bengala e óculos OIO diante de um obstáculo, com faixas de distância para diferentes intensidades de alerta."
          />
          <p className="section-afterword">A imagem acima apresenta uma ideia de níveis de aviso conforme a proximidade do obstáculo. As distâncias mostradas fazem parte da ilustração do conceito e não representam alcance validado do protótipo.</p>
        </section>

        <Slider />
        <Pessoas />

        <section className="section-block" id="visao">
          <SectionIntro
            title="Como o OIO enxerga o mundo"
            description="Este vídeo apresenta a proposta de percepção de obstáculos. Use os controles para reproduzir, pausar e ativar o som."
          />
          <VideoPlayer className="world-media" src={video2} title="Vídeo demonstrativo de como o OIO percebe obstáculos" />
        </section>

        <section className="section-block" id="arquitetura">
          <SectionIntro
            title="Arquitetura do OIO"
            description="A ilustração separa visualmente partes dos óculos e mostra a organização prevista para o protótipo."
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
            title="Especificações Técnicas"
            description="Componentes informados para o protótipo atual. As especificações podem mudar durante o desenvolvimento."
          />
          <div className="specs__table-wrap">
            <table className="specs__table">
              <caption className="visually-hidden">Componentes do protótipo OIO e suas funções</caption>
              <thead><tr><th scope="col">Componente</th><th scope="col">Função no protótipo</th></tr></thead>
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
            title="Tecnologia Assistiva não deveria ser um luxo"
            description="O OIO foi pensado com peças e componentes acessíveis."
          />
          <strong className="cost__price">~R$300,00</strong>
          <p>Estimativa inicial de materiais para o protótipo. O valor final depende dos componentes e da produção.</p>
          <div className="cost__details">
            <div className="cost__image">
              <img loading="lazy" decoding="async"
                src={img6}
                alt="Detalhe aproximado da haste preta dos óculos OIO."
              />
            </div>
            <div>
              <h3>Carcaça impressa em 3D</h3>
              <p>
                A carcaça planejada para impressão 3D permite testar e ajustar
                o formato durante o desenvolvimento.
              </p>
            </div>
          </div>
        </section>

        <section className="section-block comparison">
          <SectionIntro
            title="Não sozinhos, mas combinados."
            description="O OIO complementa o uso da bengala tradicional."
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
              <h3>Pelo resgate da sua independência.</h3>
              <p>
                O OIO foi pensado para complementar a bengala tradicional,
                acrescentando avisos para objetos suspensos e acima do solo.
              </p>
            </div>
          </div>
        </section>

        <section className="section-block team" id="equipe">
          <SectionIntro
            title="Criado por pessoas, para pessoas."
            description="Conheça quem está construindo o OIO."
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
          <p className="team__afterword">
            O projeto reúne pesquisa, programação, design e modelagem para
            explorar uma solução de mobilidade assistiva. Os perfis acima
            apresentam a equipe e suas frentes de trabalho.
          </p>
        </section>

        <Faq />
        <Banner />
        <Contact />
      </main>
    </>
  );
}
