"use client";

import { useServiceCategory } from "./CategorySelection";
import Image from "next/image";
import { categories, services, whatsappFor } from "./content";
import s from "./propuestas.module.css";

export default function ServiceFinder() {
  const { category, setCategory } = useServiceCategory();
  const filtered = category === "Todos" ? services : services.filter(service => service.category === category);

  return (
    <section className={s.finder} id="areas">
      <div className={s.shell}>
        <div className={s.sectionIntro}><h2>Encuentra la asesoría que necesitas.</h2><p>Elige el área que se relacione con tu situación o explora todos los servicios disponibles.</p></div>
        <div className={s.filterGroup} role="group" aria-label="Filtrar servicios jurídicos">
          <button type="button" aria-pressed={category === "Todos"} onClick={() => setCategory("Todos")}>Todos</button>
          {categories.map(item => <button type="button" key={item.name} aria-pressed={category === item.name} onClick={() => setCategory(item.name)}>{item.name}</button>)}
          <button type="button" aria-pressed={category === "Otros"} onClick={() => setCategory("Otros")}>Otros</button>
        </div>
        <p className={s.resultCount} aria-live="polite">{filtered.length} {filtered.length === 1 ? "servicio" : "servicios"}</p>
        <div className={s.finderList}>
          {filtered.map(area => <article className={s.finderRow} key={area.title}>
            <span className={s.finderIcon}><Image src={area.img} width={33} height={33} alt=""/></span>
            <div><span className={s.serviceCategory}>{area.category === "Otros" ? "Consulta jurídica" : "Derecho " + area.category.toLowerCase()}</span><h3>{area.title}</h3><p>{area.copy}</p><span className={s.finderSituation}>Ejemplo: {area.situation}</span></div>
            <a className={s.finderAction} href={whatsappFor(area.title.toLowerCase())} target="_blank" rel="noopener noreferrer" aria-label={"Consultar sobre " + area.title}>Consultar <span aria-hidden="true">→</span></a>
          </article>)}
        </div>
      </div>
    </section>
  );
}
