import { MediaPlaceholder, SectionIntro } from "./shared";
import img17 from "../assets/img17.webp";
import img18 from "../assets/img18.webp";
import img19 from "../assets/img19.webp";
import img20 from "../assets/img20.webp";
import "../pessoas.css";

const people = [
  ["Diego Santos", "Desenvolvedor de Software", img17, "Retrato ilustrativo de um homem com barba usando óculos OIO."],
  ["Lara Ayumi", "Auxiliar Administrativa", img18, "Retrato ilustrativo de uma mulher de cabelos escuros usando óculos OIO."],
  ["Marcela Gusmão", "Fisioterapeuta", img20, "Retrato ilustrativo de uma mulher com blusa lilás usando óculos OIO."],
  ["Roberto Silva", "Professor", img19, "Retrato ilustrativo de um homem de cabelos brancos usando óculos OIO."],
];

export default function Pessoas() {
  return (
    <section className="people">
      <SectionIntro title="Diferentes vidas, a mesma autonomia" description="Perfis ilustrativos mostram como a proposta do OIO pode fazer parte de rotinas variadas." />
      <div className="people__grid">
        {people.map(([name, role, image, alt]) => <article className="people__card" key={name}><MediaPlaceholder src={image} alt={alt} /><div><h3>{name}</h3><p>{role}</p></div></article>)}
      </div>
      <p className="people__afterword">As imagens e os perfis desta seção são ilustrativos. Eles representam diferentes situações de uso, não depoimentos de pessoas que testaram o protótipo.</p>
    </section>
  );
}
