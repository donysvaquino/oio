import { Link } from "react-router-dom";
import logo from "../../assets/oio-logo.webp";

const footerLinks = [
  ["Navegação", [["Home", "/"], ["Funcionalidades", "/funcionalidades"], ["Dados", "/dados"]]],
  ["Ajuda", [["Perguntas frequentes", "#faq"], ["Contato", "#contato"]]],
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__main">
        <Link className="footer__logo" to="/" aria-label="OIO, página inicial"><img src={logo} alt="" /></Link>
        <nav className="footer__links" aria-label="Navegação do rodapé">
          {footerLinks.map(([heading, links]) => (
            <div key={heading}>
              <h2>{heading}</h2>
              {links.map(([label, href]) => href.startsWith("#")
                ? <a key={label} href={href}>{label}</a>
                : <Link key={label} to={href}>{label}</Link>)}
            </div>
          ))}
        </nav>
      </div>
      <p className="footer__copyright">©2026 OIO.</p>
    </footer>
  );
}
