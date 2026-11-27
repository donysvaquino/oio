import Button from "../Button";

const questions = [
  ["O OIO substitui a bengala?", "Não. A bengala continua fazendo parte do deslocamento. Os óculos acrescentam avisos sobre obstáculos à frente, inclusive os suspensos."],
  ["Como funcionam os alertas?", "Os sensores ultrassônicos identificam obstáculos à frente. O Arduino Nano processa os sinais e aciona som e vibração."],
  ["Quais peças compõem o OIO?", "O OIO reúne sensores ultrassônicos HC-SR04, Arduino Nano, LEDs RGB, buzzers, motores de vibração e conexão USB para alimentação."],
  ["O OIO está à venda?", "O protótipo está finalizado. O valor mostrado no site é uma estimativa do custo dos materiais, não um preço de venda. Para saber mais, entre em contato com a equipe."],
];

export default function Faq({ dataPage = false }) {
  const items = dataPage
    ? [...questions, ["Como falar com a equipe?", "Envie uma mensagem pelo formulário de contato no fim da página."]]
    : questions;

  return (
    <section className={`faq section-block${dataPage ? " faq--data" : ""}`} id="faq">
      <div className="container">
        <h2>Perguntas Frequentes</h2>
        <div className="faq__list">
          {items.map(([question, answer], index) => (
            <details key={question} open={index === 0}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
        <p className="faq__help">Ficou com alguma dúvida? Entre em contato com a nossa equipe.</p>
        <Button href="#contato">FALE CONOSCO</Button>
      </div>
    </section>
  );
}
