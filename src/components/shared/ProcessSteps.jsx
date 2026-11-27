import deteccao from "../../assets/deteccao.webp";
import alerta from "../../assets/alerta.webp";
import desvio from "../../assets/desvio.webp";
import MediaPlaceholder from "./MediaPlaceholder";

const steps = [
  ["Detecção", "Os sensores procuram obstáculos à frente, inclusive acima do alcance da bengala.", deteccao, "Pessoa usando os óculos OIO; círculos ilustram a detecção à frente."],
  ["Alerta", "O protótipo avisa sobre a presença de um obstáculo por som e vibração.", alerta, "Vista lateral de uma pessoa com os óculos OIO; ondas ilustram o alerta."],
  ["Ação", "Com o aviso, a pessoa pode avaliar o caminho e decidir como prosseguir.", desvio, "Pessoa com óculos e bengala caminhando ao lado de uma jardineira elevada."],
];

export default function ProcessSteps() {
  return (
    <div className="process-steps container">
      {steps.map(([title, description, image, alt]) => (
        <article key={title}>
          <MediaPlaceholder className="process-steps__media" src={image} alt={alt} />
          <h3>{title}</h3>
          <p>{description}</p>
        </article>
      ))}
    </div>
  );
}
