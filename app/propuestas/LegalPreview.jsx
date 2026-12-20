import Image from "next/image";
import Link from "next/link";
import { areasDePractica, testimonios } from "../consts";
import ContactForm from "./ContactForm";
import MobileMenu from "./MobileMenu";
import s from "./propuestas.module.css";

const phone = "744 293 7245";
const telephone = "tel:+527442937245";
const email = "erickgaleana07@gmail.com";
const whatsapp = "https://wa.me/527442937245?text=" + encodeURIComponent("¡Hola! Me gustaría recibir información sobre tus servicios jurídicos.");

function Brand({ institutional = false }) {
  return (
    <a className={s.brand} href="#inicio" aria-label="Justicia y Progresismo, inicio">
      <span className={s.brandMark}><Image src="/icons/justice.png" width={30} height={30} alt="" /></span>
      <span className={s.brandName}>{institutional ? "Justicia y Progresismo" : "Erick Galeana"}
        <small>{institutional ? "Erick Galeana · Abogado" : "Justicia y Progresismo"}</small>
      </span>
    </a>
  );
}

function Nav({ institutional }) {
  return (
    <header className={s.header} id="inicio">
      {institutional && <div className={s.utility}><div className={s.shell}><span>Acapulco, Guerrero, México</span><a href={telephone}>+52 {phone}</a></div></div>}
      <div className={s.navbar}>
        <div className={s.shell}>
          <Brand institutional={institutional} />
          <nav className={s.nav} aria-label="Navegación principal">
            <a href="#areas">Servicios</a>
            <a href="#acerca">Acerca de mí</a>
            <a href="#testimonios">Testimonios</a>
            <a className={s.navContact} href="#consulta">Consulta</a>
          </nav>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

function Hero({ institutional }) {
  if (institutional) return (
    <section className={s.institutionalHero}>
      <div className={s.shell}>
        <div className={s.heroText}>
          <p className={s.kicker}>Servicios jurídicos en Acapulco</p>
          <h1>Justicia y<br />Progresismo<span>.</span></h1>
          <p className={s.heroDescription}>Asesoría y representación jurídica para proteger tus derechos y encontrar soluciones ante los desafíos legales.</p>
          <div className={s.heroActions}><a className={s.primaryButton} href="#consulta">Solicitar consulta <span aria-hidden="true">→</span></a><a className={s.phoneLink} href={telephone}>Llamar al abogado</a></div>
          <p className={s.heroCredential}>Cédula profesional 13582076</p>
        </div>
        <div className={s.cutout}>
          <Image src="/img/me.png" alt="Erick Galeana, abogado" width={362} height={561} priority sizes="(max-width: 700px) 240px, 370px" className={s.cutoutImage} />
        </div>
      </div>
      <div className={s.practiceStrip}><div className={s.shell}><span>Derecho familiar</span><span>Derecho civil</span><span>Derecho mercantil</span><span>Derecho laboral</span></div></div>
    </section>
  );
  return (
    <section className={s.editorialHero}>
      <div className={s.shell}>
        <div className={s.heroText}>
          <p className={s.kicker}>Abogado en Acapulco, Guerrero</p>
          <h1>Tus derechos.<br />Mi compromiso.</h1>
          <p className={s.heroDescription}>Asesoría legal personalizada para tomar decisiones con claridad y defender tus intereses en cada etapa de tu caso.</p>
          <div className={s.heroActions}><a className={s.primaryButton} href="#consulta">Hablemos de tu caso <span aria-hidden="true">→</span></a><a className={s.phoneLink} href={telephone}>+52 {phone}</a></div>
          <p className={s.heroCredential}>Erick Galeana · Cédula profesional 13582076</p>
        </div>
        <figure className={s.editorialPortrait}>
          <div className={s.portraitImage}><Image src="/img/profile2.jpeg" alt="Erick Galeana en su biblioteca" width={758} height={846} priority sizes="(max-width: 700px) 90vw, 460px" /></div>
          <figcaption><strong>Lic. Erick Galeana</strong><span>Asesoría y representación jurídica</span></figcaption>
        </figure>
      </div>
    </section>
  );
}

function ServiceAreas({ institutional }) {
  return (
    <section id="areas" className={s.services}>
      <div className={s.shell}>
        <div className={s.sectionIntro}>
          <h2>{institutional ? "Áreas de especialización" : "¿En qué puedo ayudarte?"}</h2>
          <p>Orientación y representación en asuntos familiares, civiles, mercantiles, laborales y amparos, con atención personalizada para cada situación.</p>
        </div>
        <div className={s.serviceGrid}>
          {areasDePractica.map(area => (
            <article key={area.title} className={s.serviceItem}>
              {institutional && <Image src={area.img} alt="" width={36} height={36} className={s.serviceIcon} />}
              <h3>{area.title === "Otros" ? "Otros asuntos jurídicos" : area.title}</h3>
              <p>{area.description}</p>
            </article>
          ))}
        </div>
        <a className={s.textLink} href="#consulta">Consulta sobre tu situación <span aria-hidden="true">→</span></a>
      </div>
    </section>
  );
}

function About({ institutional }) {
  return (
    <section className={s.about} id="acerca">
      <div className={s.shell}>
        {institutional && <div className={s.aboutPhoto}><Image src="/img/profile.jpeg" alt="Retrato del abogado Erick Galeana" width={595} height={899} sizes="(max-width: 700px) 80vw, 360px" /></div>}
        <div className={s.aboutCopy}>
          <p className={s.kicker}>Acerca de mí</p>
          <h2>Un abogado comprometido con tus necesidades.</h2>
          <p>Soy Erick Galeana. Mi práctica se centra en brindar asesoría y representación jurídica, siempre enfocándome en los intereses y derechos de mis clientes. Cada caso es único y merece atención dedicada para encontrar la estrategia legal adecuada.</p>
          <a className={s.textLink} href="#consulta">Ponte en contacto conmigo <span aria-hidden="true">→</span></a>
        </div>
        {!institutional && <aside className={s.credentials}><span className={s.signature}>Erick Galeana</span><span>Abogado · Acapulco, Guerrero</span><div className={s.credentialRule} /><strong>13582076</strong><span>Cédula profesional</span></aside>}
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className={s.testimonials} id="testimonios">
      <div className={s.shell}>
        <div className={s.sectionIntro}><h2>Lo que dicen mis clientes</h2><p>Experiencias de quienes han recibido asesoría y acompañamiento jurídico.</p></div>
        <div className={s.quotes}>
          {testimonios.map((t, index) => (
            <figure key={t.nombre + index} className={s.quote}>
              <span className={s.quoteMark} aria-hidden="true">“</span>
              <blockquote>{t.comentario.trim()}</blockquote>
              <figcaption>{t.nombre}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="consulta" className={s.contact}>
      <div className={s.shell}>
        <div className={s.contactCopy}>
          <h2>Hablemos de tu caso.</h2>
          <p>Si necesitas asesoría legal, cuéntame tu situación para que podamos conversar sobre los siguientes pasos.</p>
          <dl className={s.contactDetails}>
            <div><dt>Teléfono</dt><dd><a href={telephone}>+52 {phone}</a></dd></div>
            <div><dt>Correo electrónico</dt><dd><a href={"mailto:" + email}>{email}</a></dd></div>
            <div><dt>Ubicación</dt><dd>Acapulco, Guerrero, México</dd></div>
          </dl>
          <a className={s.whatsappLink} href={whatsapp} target="_blank" rel="noopener noreferrer">Escríbeme por WhatsApp <span aria-hidden="true">→</span></a>
        </div>
        <div className={s.formPanel}><h3>Solicitar una consulta</h3><ContactForm /></div>
      </div>
    </section>
  );
}

export default function LegalPreview({ variant }) {
  const institutional = variant === "institucional";
  return (
    <div className={s.preview + " " + (institutional ? s.institutional : s.editorial)} lang="es">
      <Nav institutional={institutional} />
      <main><Hero institutional={institutional} /><ServiceAreas institutional={institutional} /><About institutional={institutional} /><Testimonials /><Contact /></main>
      <footer className={s.footer}><div className={s.shell}><Brand institutional={institutional} /><span>Acapulco, Guerrero · México</span><a href="#inicio">Volver arriba ↑</a></div></footer>
      <div className={s.reviewLinks}><Link href="/propuestas">Comparar diseños</Link><Link href="/">Ver diseño original</Link></div>
    </div>
  );
}
