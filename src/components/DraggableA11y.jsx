import { useEffect } from "react";

// Deixa os botões flutuantes de acessibilidade (SeeB e VLibras) arrastáveis,
// para a pessoa tirá-los da frente do conteúdo. Usa a propriedade CSS `translate`,
// que se soma ao posicionamento original dos widgets sem alterá-lo.
const KEY = "oio-a11y-offsets";
const TARGETS = {
  seeb: () => document.querySelector("seeb-widget")?.shadowRoot?.querySelector("#a11y-icon"),
  vlibras: () => document.querySelector("[vw-access-button]"),
};
const DRAG_THRESHOLD = 6;

function readOffsets() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}
function writeOffsets(data) {
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* sem armazenamento */ }
}

function makeDraggable(name, el) {
  const offsets = readOffsets();
  let x = offsets[name]?.x || 0;
  let y = offsets[name]?.y || 0;

  const apply = () => { el.style.setProperty("translate", `${x}px ${y}px`); };
  const clamp = () => {
    // mantém o botão inteiro dentro da tela
    el.style.setProperty("translate", `${x}px ${y}px`);
    const r = el.getBoundingClientRect();
    if (!r.width) return;
    x += Math.min(0, innerWidth - r.right) + Math.max(0, -r.left);
    y += Math.min(0, innerHeight - r.bottom) + Math.max(0, -r.top);
    apply();
  };
  if (x || y) clamp();

  el.style.touchAction = "none";
  el.style.cursor = "grab";

  let start = null;
  let dragged = false;

  const onDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    start = { px: e.clientX, py: e.clientY, x, y };
    dragged = false;
  };
  const onMove = (e) => {
    if (!start) return;
    const dx = e.clientX - start.px;
    const dy = e.clientY - start.py;
    if (!dragged && Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
    if (!dragged) {
      dragged = true;
      try { el.setPointerCapture(e.pointerId); } catch { /* ignorado */ }
      el.style.cursor = "grabbing";
    }
    x = start.x + dx;
    y = start.y + dy;
    clamp();
    e.preventDefault();
  };
  const onUp = (e) => {
    if (!start) return;
    start = null;
    el.style.cursor = "grab";
    if (dragged) {
      try { el.releasePointerCapture(e.pointerId); } catch { /* ignorado */ }
      writeOffsets({ ...readOffsets(), [name]: { x, y } });
    }
  };
  // depois de arrastar, o "click" não deve abrir/fechar o painel
  const onClickCapture = (e) => {
    if (!dragged) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    dragged = false;
  };

  el.addEventListener("pointerdown", onDown);
  el.addEventListener("pointermove", onMove);
  el.addEventListener("pointerup", onUp);
  el.addEventListener("pointercancel", onUp);
  const clickHost = el.parentNode || el;
  clickHost.addEventListener("click", onClickCapture, true);
  window.addEventListener("resize", clamp);

  return () => {
    el.removeEventListener("pointerdown", onDown);
    el.removeEventListener("pointermove", onMove);
    el.removeEventListener("pointerup", onUp);
    el.removeEventListener("pointercancel", onUp);
    clickHost.removeEventListener("click", onClickCapture, true);
    window.removeEventListener("resize", clamp);
  };
}

export default function DraggableA11y() {
  useEffect(() => {
    const cleanups = {};
    const attach = () => {
      for (const [name, find] of Object.entries(TARGETS)) {
        if (cleanups[name]) continue;
        const el = find();
        if (el) cleanups[name] = makeDraggable(name, el);
      }
      return Object.keys(cleanups).length === Object.keys(TARGETS).length;
    };
    if (attach()) return () => Object.values(cleanups).forEach((fn) => fn());

    // os widgets carregam depois da página: tenta de novo por até 30 s
    const timer = setInterval(() => { if (attach()) clearInterval(timer); }, 500);
    const stop = setTimeout(() => clearInterval(timer), 30000);
    return () => {
      clearInterval(timer);
      clearTimeout(stop);
      Object.values(cleanups).forEach((fn) => fn());
    };
  }, []);

  return null;
}
