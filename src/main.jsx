import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import Funcionalidades from "./pages/Funcionalidades.jsx";
import Dados from "./pages/Dados.jsx";
import SiteLayout from "./components/SiteLayout.jsx";
import "./index.css";

const router = createBrowserRouter([
  { element: <SiteLayout />, children: [
    { path: "/", element: <App /> },
    { path: "/funcionalidades", element: <Funcionalidades /> },
    { path: "/dados", element: <Dados /> },
    { path: "/avaliacoes", lazy: async () => ({ Component: (await import("./pages/Avaliacoes.jsx")).default }) },
  ] },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode><RouterProvider router={router} /></StrictMode>,
);
