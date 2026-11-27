import { useState } from "react";

const endpoint = "https://formsubmit.co/ajax/oiosensorial@gmail.com";

export default function Contact() {
  const [status, setStatus] = useState("idle");
  const [notice, setNotice] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    if (fields.get("_honey")) return;

    setStatus("sending");
    setNotice("");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          email: String(fields.get("email") || "").trim(),
          _replyto: String(fields.get("email") || "").trim(),
          _subject: `[OIO] ${String(fields.get("subject") || "").trim()}`,
          Assunto: String(fields.get("subject") || "").trim(),
          Mensagem: String(fields.get("message") || "").trim(),
          _honey: "",
        }),
      });
      const result = await response.json();
      if (!response.ok || String(result.success) !== "true") throw new Error("Delivery failed");
      form.reset();
      setStatus("success");
      setNotice("Mensagem enviada. Obrigado por entrar em contato!");
    } catch {
      setStatus("error");
      setNotice("Não foi possível enviar a mensagem agora. Tente novamente mais tarde.");
    }
  }

  return (
    <section className="contact section-block" id="contato" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div>
          <h2 id="contact-title">Contato</h2>
          <p>Tem alguma dúvida ou sugestão? Envie sua mensagem para a equipe do OIO.</p>
        </div>
        <form onSubmit={handleSubmit} aria-labelledby="contact-title" aria-describedby="contact-instructions">
          <p className="contact__instructions" id="contact-instructions">Todos os campos são obrigatórios.</p>
          <label htmlFor="contact-email">Seu e-mail</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="Seu e-mail" maxLength={254} required />
          <label htmlFor="contact-subject">Assunto</label>
          <input id="contact-subject" name="subject" placeholder="Assunto da mensagem" maxLength={150} required />
          <label htmlFor="contact-message">Mensagem</label>
          <textarea id="contact-message" name="message" placeholder="Escreva sua mensagem" maxLength={5000} required />
          <input className="contact__honeypot" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button className="button" type="submit" disabled={status === "sending"}>{status === "sending" ? "ENVIANDO..." : "ENVIAR"}</button>
          {notice && <p className="contact__notice" role={status === "error" ? "alert" : "status"}>{notice}</p>}
          <p className="contact__privacy">O envio é feito pelo FormSubmit. Seu e-mail e sua mensagem são encaminhados à equipe do OIO para resposta.</p>
        </form>
      </div>
    </section>
  );
}
