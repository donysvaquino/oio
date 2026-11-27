import { Banner, Contact, Faq, SectionIntro } from "../components/shared";
import deteccao from "../assets/deteccao.webp";
import "./Dados.css";

const metrics = [
  ["14,4 milhões", "de pessoas com deficiência, entre moradores do Brasil com 2 anos ou mais."],
  ["7,9 milhões", "de pessoas com muita dificuldade ou impossibilidade de enxergar, mesmo com óculos ou lentes."],
  ["7,3%", "da população brasileira com 2 anos ou mais tinha alguma deficiência."],
];

const chart = [
  ["Enxergar", "7,9 milhões", 100],
  ["Andar ou subir degraus", "5,2 milhões", 66],
];

export default function Dados() {
  return (
    <>
      <main id="main-content" aria-labelledby="page-title" tabIndex={-1}>
        <section className="data-intro">
          <SectionIntro as="h1" titleId="page-title" title="Deficiência visual no Brasil em números" description="O Censo 2022 registra milhões de pessoas com muita dificuldade ou impossibilidade de enxergar. Esses dados ajudam a entender por que a mobilidade acessível importa." />
          <ul className="data-metrics">
            {metrics.map(([value, description]) => <li key={value}><strong>{value}</strong><p>{description}</p></li>)}
          </ul>
          <div className="data-chart">
            <h2>Dificuldades funcionais no Brasil — Censo 2022</h2>
            <table className="data-chart__table">
              <caption className="visually-hidden">Pessoas com dois anos ou mais que declararam muita dificuldade ou impossibilidade, por tipo de atividade</caption>
              <thead className="visually-hidden"><tr><th scope="col">Atividade</th><th scope="col">Comparação visual</th><th scope="col">Pessoas</th></tr></thead>
              <tbody>
                {chart.map(([label, value, width]) => <tr key={label}><th scope="row">{label}</th><td><div className="data-chart__track" aria-hidden="true"><div style={{ width: `${width}%` }} /></div></td><td>{value}</td></tr>)}
              </tbody>
            </table>
            <p>As categorias podem se sobrepor: uma mesma pessoa pode ter mais de uma dificuldade. Os números se referem a pessoas com 2 anos ou mais, conforme os resultados preliminares da amostra.</p>
            <p className="data-chart__source">Fonte: <a href="https://educa.ibge.gov.br/criancas/voce-sabia/23239-deficiencia.html">IBGE, Censo Demográfico 2022</a>.</p>
          </div>
        </section>

        <section className="data-process section-block">
          <SectionIntro title="O que esses dados mostram para o OIO?" />
          <div className="data-process__content container">
            <img loading="lazy" decoding="async"
              className="data-process__image"
              src={deteccao}
              alt="Imagem ilustrativa de uma pessoa usando os óculos OIO."
            />
            <div className="data-process__text">
              <h3>Mobilidade começa com acesso à informação</h3>
              <p>Segundo o Censo 2022, 7,9 milhões de pessoas no Brasil têm muita dificuldade ou impossibilidade de enxergar, mesmo com óculos ou lentes. Para quem se desloca pela cidade, reconhecer obstáculos no caminho é parte da autonomia.</p>
              <p>O OIO usa sensores para identificar objetos à frente e avisar por som e vibração. Ele complementa a bengala, especialmente diante de obstáculos suspensos, sem tirar de quem o usa a decisão sobre como seguir.</p>
            </div>
          </div>
        </section>

        <Faq dataPage /><Banner /><Contact />
      </main>
    </>
  );
}
