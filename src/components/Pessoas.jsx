import { MediaPlaceholder, SectionIntro } from "./shared";
import img17 from "../assets/img17.webp";
import img18 from "../assets/img18.webp";
import img19 from "../assets/img19.webp";
import img20 from "../assets/img20.webp";
import "../pessoas.css";

const people = [
  ["Na rua", "Avisos sobre obstáculos à frente", img17, "Imagem ilustrativa de um homem com barba usando óculos OIO."],
  ["No trabalho", "Mais informação durante o trajeto", img18, "Imagem ilustrativa de uma mulher de cabelos escuros usando óculos OIO."],
  ["Nos encontros", "Autonomia para circular e participar", img20, "Imagem ilustrativa de uma mulher com blusa lilás usando óculos OIO."],
  ["Na rotina", "Uso combinado com a bengala", img19, "Imagem ilustrativa de um homem de cabelos brancos usando óculos OIO."],
];

export default function Pessoas() {
  return (
    <section className="people">
      <SectionIntro title="O caminho faz parte da vida" description="Rua, trabalho e encontros trazem obstáculos diferentes. O OIO acrescenta avisos para que cada pessoa possa avaliar o percurso." />
      <div className="people__grid">
        {people.map(([name, role, image, alt]) => <article className="people__card" key={name}><MediaPlaceholder src={image} alt={alt} /><div><h3>{name}</h3><p>{role}</p></div></article>)}
      </div>
      <p className="people__afterword">Imagens ilustrativas de situações de uso do OIO.</p>
    </section>
  );
}
