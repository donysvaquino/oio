import img16 from "../../assets/img16.webp";

export default function Banner() {
  return (
    <section className="banner container" aria-label="Conheça o projeto">
      <img loading="lazy" decoding="async" className="banner__image" src={img16} alt="Pessoa usando óculos OIO em um mirante ao pôr do sol." />
      <div>
        <p>Mais que um projeto</p>
        <h2>Um passo para um mundo mais inclusivo.</h2>
      </div>
    </section>
  );
}
