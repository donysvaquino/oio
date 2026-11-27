import { Link } from "react-router-dom";

export default function Button({ children = "CONHECER PRODUTO", href = "#especificacoes", className = "" }) {
  const classes = `button ${className}`.trim();
  return href.startsWith("/")
    ? <Link className={classes} to={href}>{children}</Link>
    : <a className={classes} href={href}>{children}</a>;
}
