import { Link } from "react-router-dom";
import logo from "../../assets/oio-logo.webp";

const footerLinks = [
  ["Navegação", [["Home", "/"], ["Funcionalidades", "/funcionalidades"], ["Dados", "/dados"], ["Nos avalie", "/avaliacoes"]]],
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
          <div className="footer__social">
            <h2>Fale com o OIO</h2>
            <div className="footer__social-links">
              <a href="https://www.instagram.com/oiosensorial/" target="_blank" rel="noopener noreferrer" aria-label="Instagram do OIO, @oiosensorial (abre em nova aba)">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                  <circle cx="12" cy="12" r="4.2" />
                  <circle cx="17.6" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
                <span>@oiosensorial</span>
              </a>
              <a href="mailto:oiosensorial@gmail.com">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
                  <path d="m3 6 9 7 9-7" />
                </svg>
                <span>oiosensorial@gmail.com</span>
              </a>
            </div>
          </div>
        </nav>
      </div>
      <p className="footer__copyright">©2026 OIO.</p>
    </footer>
  );
}
