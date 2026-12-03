import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/oio-logo.webp";

const links = [["HOME", "/"], ["FUNCIONALIDADES", "/funcionalidades"], ["DADOS", "/dados"], ["AVALIE", "/avaliacoes"]];

export default function Nav({ overlay = false }) {
  const [transparent, setTransparent] = useState(overlay);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    if (!overlay) return;

    const hero = document.querySelector("[data-nav-hero]");
    if (!hero) return;

    const updateHeader = () => {
      setTransparent(hero.getBoundingClientRect().bottom > 72);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("resize", updateHeader);

    return () => {
      window.removeEventListener("scroll", updateHeader);
      window.removeEventListener("resize", updateHeader);
    };
  }, [overlay]);

  return (
    <header className={`site-header${overlay ? " site-header--over-hero" : ""}${transparent && !menuOpen ? " site-header--transparent" : ""}${menuOpen ? " site-header--menu-open" : ""}`}>
      <nav className="nav" aria-label="Navegação principal">
        <Link className="nav__logo" to="/" aria-label="OIO, página inicial" onClick={() => setMenuOpen(false)}><img src={logo} alt="" /></Link>
        <button ref={toggleRef} className="nav__toggle" type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} aria-controls="nav-links" onClick={() => setMenuOpen((open) => !open)}>
          <span />
          <span />
          <span />
        </button>
        <ul id="nav-links" className={menuOpen ? "nav__links--open" : ""}>{links.map(([label, path]) => <li key={path}><NavLink to={path} end={path === "/"} onClick={() => setMenuOpen(false)}>{label}</NavLink></li>)}</ul>
      </nav>
    </header>
  );
}
