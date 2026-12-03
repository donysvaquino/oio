import { useEffect, useState } from "react";
import { addDoc, collection, limit, onSnapshot, orderBy, query, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { SectionIntro } from "../components/shared";
import "./Avaliacoes.css";

const colecao = collection(db, "avaliacoes");

function formatarData(timestamp) {
  const data = timestamp?.toDate?.();
  return data ? data.toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" }) : "";
}

export default function Avaliacoes() {
  const [status, setStatus] = useState("idle");
  const [notice, setNotice] = useState("");
  const [comentarios, setComentarios] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erroLista, setErroLista] = useState(false);

  useEffect(() => {
    const consulta = query(colecao, orderBy("criadoEm", "desc"), limit(100));
    return onSnapshot(
      consulta,
      (snap) => {
        setComentarios(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
        setCarregando(false);
      },
      () => {
        setErroLista(true);
        setCarregando(false);
      },
    );
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    if (fields.get("_honey")) return;

    setStatus("sending");
    setNotice("");
    try {
      await addDoc(colecao, {
        nome: String(fields.get("nome") || "").trim(),
        perfil: fields.get("perfil") === "aluno" ? "aluno" : "visitante",
        comentario: String(fields.get("comentario") || "").trim(),
        criadoEm: serverTimestamp(),
      });
      form.reset();
      setStatus("success");
      setNotice("Avaliação enviada. Obrigado por contar o que achou do OIO!");
    } catch {
      setStatus("error");
      setNotice("Não foi possível enviar sua avaliação agora. Tente novamente mais tarde.");
    }
  }

  return (
    <main id="main-content" aria-labelledby="page-title" tabIndex={-1}>
      <section className="avaliacoes-intro">
        <SectionIntro
          as="h1"
          titleId="page-title"
          title="Nos avalie"
          description="Conheceu o OIO? Conte o que achou do projeto. Seu nome e seu comentário ficam visíveis para quem visitar esta página."
        />
      </section>

      <section className="contact avaliacoes-form section-block" aria-labelledby="avaliacao-titulo">
        <div className="container contact__grid">
          <div>
            <h2 id="avaliacao-titulo">Deixe seu comentário</h2>
            <p>Diga o que você achou do OIO: o que gostou, o que achou interessante ou o que poderia melhorar.</p>
          </div>
          <form onSubmit={handleSubmit} aria-labelledby="avaliacao-titulo" aria-describedby="avaliacao-instrucoes">
            <p className="contact__instructions" id="avaliacao-instrucoes">Todos os campos são obrigatórios.</p>
            <label htmlFor="avaliacao-nome">Seu nome</label>
            <input id="avaliacao-nome" name="nome" autoComplete="name" placeholder="Seu nome" minLength={2} maxLength={60} required />
            <fieldset className="avaliacoes-perfil">
              <legend>Você é</legend>
              <label><input type="radio" name="perfil" value="aluno" required /><span>Aluno</span></label>
              <label><input type="radio" name="perfil" value="visitante" /><span>Visitante</span></label>
            </fieldset>
            <label htmlFor="avaliacao-comentario">Comentário</label>
            <textarea id="avaliacao-comentario" name="comentario" placeholder="Escreva sua opinião sobre o OIO" minLength={5} maxLength={500} required />
            <input className="contact__honeypot" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <button className="button" type="submit" disabled={status === "sending"}>{status === "sending" ? "ENVIANDO..." : "ENVIAR"}</button>
            {notice && <p className="contact__notice" role={status === "error" ? "alert" : "status"}>{notice}</p>}
          </form>
        </div>
      </section>

      <section className="avaliacoes-lista section-block" aria-labelledby="avaliacoes-titulo">
        <SectionIntro title="O que estão dizendo" className="avaliacoes-lista__intro" />
        <span id="avaliacoes-titulo" className="visually-hidden">Comentários recebidos</span>
        {carregando && <p className="avaliacoes-lista__vazio">Carregando comentários…</p>}
        {erroLista && <p className="avaliacoes-lista__vazio">Não foi possível carregar os comentários agora.</p>}
        {!carregando && !erroLista && comentarios.length === 0 && <p className="avaliacoes-lista__vazio">Ainda não há comentários. Seja a primeira pessoa a avaliar!</p>}
        <ul className="avaliacoes-lista__itens">
          {comentarios.map((c) => (
            <li key={c.id}>
              <p className="avaliacoes-lista__texto">{c.comentario}</p>
              <p className="avaliacoes-lista__autor"><strong>{c.nome}{c.perfil && <span className="avaliacoes-lista__perfil">{c.perfil === "aluno" ? "Aluno" : "Visitante"}</span>}</strong>{formatarData(c.criadoEm) && <time>{formatarData(c.criadoEm)}</time>}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
