import Image from "next/image";
import { faqs, processSteps, preparations, whatsapp, telephone } from "./content";
import { WhatsAppIcon } from "./WhatsAppFloat";
import s from "./propuestas.module.css";

export function TrustStrip() {
  return (
    <section className={s.trustStrip} aria-label="Información profesional">
      <div className={s.shell}>
        <div><span className={s.trustSymbol}>EG</span><div><strong>Atención personalizada</strong><span>Lic. Erick Galeana</span></div></div>
        <div><span className={s.trustSymbol}>§</span><div><strong>Cédula profesional</strong><span>13582076</span></div></div>
        <div><span className={s.trustSymbol}><Image src="/icons/ubication.png" alt="" width={20} height={20}/></span><div><strong>Acapulco, Guerrero</strong><span>Servicios jurídicos</span></div></div>
      </div>
    </section>
  );
}

export function Process({ variant }) {
  return (
    <section className={s.process} id="proceso">
      <div className={s.shell}>
        <div className={s.sectionIntro}>
          <h2>{variant === "institucional" ? "Cómo se atiende tu asunto" : "Tu primer paso no tiene por qué ser complicado."}</h2>
          <p>Una consulta es el punto de partida para comprender tu situación y evaluar qué alternativas de atención se ajustan a tu caso.</p>
        </div>
        <ol className={s.steps}>
          {processSteps.map((step, i) => <li key={step.title}><div className={s.stepIndex}>{i + 1}</div><h3>{step.title}</h3><p>{step.description}</p></li>)}
        </ol>
        <a href="#consulta" className={s.textLink}>Iniciar una consulta <span aria-hidden="true">→</span></a>
      </div>
    </section>
  );
}

export function Preparation({ variant }) {
  const institutional = variant === "institucional";
  return (
    <section className={s.preparation}>
      <div className={s.shell}>
        <div className={s.prepImage}>
          <Image src="/img/law.jpg" alt="Escultura de la justicia con una balanza" width={588} height={840} sizes="(max-width: 780px) 80vw, 320px" />
        </div>
        <div className={s.prepCopy}>
          <h2>{institutional ? "Prepara tu consulta jurídica" : "Antes de la primera conversación"}</h2>
          <p>Si tienes información a la mano, te ayudará a explicar mejor el asunto. Si todavía no cuentas con todos los documentos, podemos empezar por los hechos que recuerdas.</p>
          <ul className={s.prepList}>{preparations.map(item => <li key={item}>{item}</li>)}</ul>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={s.whatsappOutline}><WhatsAppIcon size={19}/> Consultar por WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  return (
    <section className={s.faq} id="preguntas">
      <div className={s.shell}>
        <div className={s.faqIntro}><h2>Preguntas frecuentes</h2><p>Lo que conviene saber antes de comunicarte. Si tienes otra duda, puedes preguntarme directamente.</p><a className={s.textLink} href="#consulta">Contactar al abogado <span aria-hidden="true">→</span></a></div>
        <div className={s.faqList}>{faqs.map(({ q, a }) => <details key={q}><summary>{q}<span aria-hidden="true" className={s.faqToggle}></span></summary><p>{a}</p></details>)}</div>
      </div>
    </section>
  );
}

export function ContactBanner() {
  return <section className={s.contactBanner}><div className={s.shell}><div><h2>¿Tienes una situación legal que resolver?</h2><p>No tienes que tener todas las respuestas para dar el primer paso.</p></div><div className={s.bannerActions}><a href={whatsapp} target="_blank" rel="noopener noreferrer" className={s.primaryButton}><WhatsAppIcon size={20}/> Escribir por WhatsApp</a><a href={telephone} className={s.phoneLink}>Llamar al abogado</a></div></div></section>;
}
