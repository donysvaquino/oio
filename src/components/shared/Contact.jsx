import { useState } from "react";

export default function Contact() {
  const [notice, setNotice] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setNotice("O envio de mensagens ainda não está disponível neste protótipo.");
  }

  return (
    <section className="contact section-block" id="contato" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div>
          <h2 id="contact-title">Contato</h2>
          <p>Este formulário é demonstrativo. O envio de mensagens ainda não está disponível.</p>
          <p className="contact__email">Para falar com a equipe, escreva para <a href="mailto:oiosensorial@gmail.com">oiosensorial@gmail.com</a>.</p>
        </div>
        <form onSubmit={handleSubmit} aria-labelledby="contact-title" aria-describedby="contact-instructions">
          <p className="contact__instructions" id="contact-instructions">Todos os campos são obrigatórios.</p>
          <label htmlFor="contact-email">E-mail</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="Seu e-mail" required />
          <label htmlFor="contact-subject">Assunto</label>
          <input id="contact-subject" name="subject" placeholder="Assunto da mensagem" required />
          <label htmlFor="contact-message">Mensagem</label>
          <textarea id="contact-message" name="message" placeholder="Escreva sua mensagem" required />
          <button className="button" type="submit">ENVIAR</button>
          {notice && <p className="contact__notice" role="status">{notice}</p>}
        </form>
      </div>
    </section>
  );
}
