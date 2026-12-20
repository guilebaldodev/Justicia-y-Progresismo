"use client";

import { useRef } from "react";
import s from "./propuestas.module.css";

export default function MobileMenu() {
  const menu = useRef(null);
  function close() {
    if (menu.current) menu.current.open = false;
  }
  return (
    <details className={s.mobileNav} ref={menu}>
      <summary>Menú <span aria-hidden="true">☰</span></summary>
      <nav aria-label="Navegación móvil">
        <a href="#areas" onClick={close}>Servicios</a>
        <a href="#acerca" onClick={close}>Acerca de mí</a>
        <a href="#testimonios" onClick={close}>Testimonios</a>
        <a href="#preguntas" onClick={close}>Preguntas</a>
        <a href="#consulta" onClick={close}>Consulta</a>
      </nav>
    </details>
  );
}
