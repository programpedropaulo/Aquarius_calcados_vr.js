"use client";

// Importa o bundle JS (tooltip, dropdown, modal, etc.)
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { useEffect } from "react";

export default function BootstrapClient() {
  // Exemplo: habilitar tooltips globais (opcional)
  useEffect(() => {
    if (typeof window === "undefined") return;
    // @ts-ignore
    const tooltipTriggerList = Array.from(
      document.querySelectorAll('[data-bs-toggle="tooltip"]')
    );
    // @ts-ignore
    tooltipTriggerList.forEach((el) => new window.bootstrap.Tooltip(el));
  }, []);

  return null;
}
