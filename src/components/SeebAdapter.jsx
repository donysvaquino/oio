import { useEffect } from "react";

// O widget externo usa Shadow DOM. Este adaptador mantém seus controles fora
// da navegação por teclado enquanto o painel está fechado.
export default function SeebAdapter() {
  useEffect(() => {
    let cleanupWidget = () => {};
    let connected = false;

    const connect = () => {
      if (connected) return;
      const widget = document.querySelector("seeb-widget");
      const root = widget?.shadowRoot;
      const icon = root?.querySelector("#a11y-icon");
      const panel = root?.querySelector("#a11y-panel");
      const close = root?.querySelector("#a11y-close-btn");
      if (!root || !icon || !panel || !close) return;
      connected = true;
      bodyObserver.disconnect();

      icon.setAttribute("role", "button");
      icon.setAttribute("tabindex", "0");
      icon.setAttribute("aria-controls", "a11y-panel");
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-label", "Opções de acessibilidade SeeB");
      const focusStyle = document.createElement("style");
      focusStyle.textContent = "#a11y-icon:focus-visible, #a11y-panel :focus-visible { outline: 3px solid #2457e6 !important; outline-offset: 3px !important; }";
      root.appendChild(focusStyle);

      const savedTabIndex = new Map();
      const restorePanelTabOrder = () => {
        savedTabIndex.forEach((value, element) => {
          if (value === null) element.removeAttribute("tabindex");
          else element.setAttribute("tabindex", value);
        });
        savedTabIndex.clear();
      };

      let wasOpen = panel.classList.contains("open");
      const syncPanel = () => {
        const isOpen = panel.classList.contains("open");
        const focusWasInside = panel.contains(root.activeElement);
        panel.toggleAttribute("inert", !isOpen);
        panel.setAttribute("aria-hidden", String(!isOpen));
        if (isOpen) restorePanelTabOrder();
        else panel.querySelectorAll("a, button, input, select, textarea, [tabindex]").forEach((element) => {
          if (!savedTabIndex.has(element)) savedTabIndex.set(element, element.getAttribute("tabindex"));
          element.setAttribute("tabindex", "-1");
        });
        icon.setAttribute("aria-expanded", String(isOpen));
        icon.setAttribute("aria-label", isOpen ? "Fechar opções de acessibilidade SeeB" : "Abrir opções de acessibilidade SeeB");
        if (isOpen && !wasOpen) close.focus();
        if (!isOpen && wasOpen && focusWasInside) icon.focus();
        wasOpen = isOpen;
      };

      const activateOnKeyboard = (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          event.stopPropagation();
          widget.togglePanel?.(!panel.classList.contains("open"));
        }
      };
      const closeOnEscape = (event) => {
        if (event.key === "Escape" && panel.classList.contains("open")) {
          event.preventDefault();
          widget.togglePanel?.(false);
        }
      };
      icon.addEventListener("keydown", activateOnKeyboard);
      root.addEventListener("keydown", closeOnEscape);
      const panelObserver = new MutationObserver(syncPanel);
      panelObserver.observe(panel, { attributes: true, attributeFilter: ["class"] });
      syncPanel();

      cleanupWidget = () => {
        panelObserver.disconnect();
        icon.removeEventListener("keydown", activateOnKeyboard);
        root.removeEventListener("keydown", closeOnEscape);
        restorePanelTabOrder();
        panel.removeAttribute("inert");
        panel.removeAttribute("aria-hidden");
        focusStyle.remove();
      };
    };

    const bodyObserver = new MutationObserver(connect);
    bodyObserver.observe(document.body, { childList: true, subtree: true });
    connect();
    return () => {
      bodyObserver.disconnect();
      cleanupWidget();
    };
  }, []);

  return null;
}
