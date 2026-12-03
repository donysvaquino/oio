import { useLayoutEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Nav from "./Nav";
import LoadingScreen from "./LoadingScreen";
import Footer from "./shared/Footer";
import SeebAdapter from "./SeebAdapter";
import DraggableA11y from "./DraggableA11y";

const pageTitles = {
  "/": "Início | OIO",
  "/funcionalidades": "Funcionalidades | OIO",
  "/dados": "Dados | OIO",
  "/avaliacoes": "Nos avalie | OIO",
};

export default function SiteLayout() {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);

  useLayoutEffect(() => {
    document.title = pageTitles[pathname] ?? "OIO";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    if (previousPath.current !== pathname) {
      document.getElementById("main-content")?.focus({ preventScroll: true });
      previousPath.current = pathname;
    }
  }, [pathname]);

  return (
    <>
      <LoadingScreen />
      <SeebAdapter />
      <DraggableA11y />
      <a className="skip-link" href="#main-content">Pular para o conteúdo principal</a>
      <Nav key={pathname} overlay={pathname !== "/dados" && pathname !== "/avaliacoes"} />
      <Outlet />
      <Footer />
    </>
  );
}
