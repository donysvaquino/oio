import Button from "../Button";

const questions = [
  ["O OIO substitui a bengala?", "Não. O OIO foi pensado para complementar a bengala e ajudar a perceber obstáculos fora do seu alcance."],
  ["Como funcionam os alertas?", "Os sensores identificam obstáculos e o dispositivo responde com alertas sonoros e vibratórios."],
  ["O OIO pode ser usado no dia a dia?", "O projeto foi pensado para acompanhar diferentes situações da rotina."],
  ["Como posso conhecer o projeto?", "Explore as páginas de funcionalidades e dados ou entre em contato com a equipe."],
];

export default function Faq({ dataPage = false }) {
  const items = dataPage
    ? [...questions, ["Onde encontro mais informações?", "Você pode explorar as outras páginas do projeto ou entrar em contato com a equipe."]]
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
