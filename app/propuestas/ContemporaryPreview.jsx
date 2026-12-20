import Image from "next/image";
import { phone, whatsapp, telephone } from "./content";
import { CategorySelection, QuickCategories } from "./CategorySelection";
import { Brand, Contact, Testimonials, PreviewFooter } from "./LegalPreview";
import { Process, Preparation, FAQ, ContactBanner } from "./ExtraSections";
import { WhatsAppIcon } from "./WhatsAppFloat";
import MobileMenu from "./MobileMenu";
import ServiceFinder from "./ServiceFinder";
import s from "./propuestas.module.css";

function ModernNav() {
  return <header className={s.modernHeader} id="inicio">
    <div className={s.shell}>
      <Brand/>
      <nav className={s.modernNav} aria-label="Navegación principal"><a href="#areas">Servicios</a><a href="#acerca">El abogado</a><a href="#proceso">Cómo funciona</a><a href="#preguntas">Preguntas</a><a href="#consulta" className={s.modernContact}>Consulta →</a></nav>
      <MobileMenu/>
    </div>
  </header>;
}

function ModernHero() {
  return <section className={s.modernHero}>
    <div className={s.shell}>
      <div className={s.modernHeadline}>
        <p className={s.kicker}>Abogado en Acapulco</p>
        <h1>Asesoría legal para<br className={s.modernBreak}/> decisiones importantes.</h1>
        <p>Encuentra orientación para tus asuntos familiares, patrimoniales, laborales y comerciales. Hablemos de tu situación y de cómo podemos abordarla.</p>
        <div className={s.heroActions}><a href="#consulta" className={s.primaryButton}>Solicitar consulta <span aria-hidden="true">→</span></a><a href={whatsapp} className={s.whatsappOutline} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={20}/> WhatsApp</a></div>
      </div>
      <div className={s.modernHeroFeature}>
        <div className={s.modernPhoto}><Image src="/img/pavel5.png" alt="Licenciado Erick Galeana" width={1080} height={1012} priority sizes="(max-width: 780px) 90vw, 490px"/><div className={s.modernPhotoCaption}><strong>Erick Galeana</strong><span>Abogado · Cédula 13582076</span></div></div>
        <div className={s.modernQuick}>
          <h2>¿Qué necesitas resolver?</h2>
          <p>Encuentra el punto de partida para tu consulta.</p>
          <QuickCategories/>
        </div>
      </div>
    </div>
  </section>;
}

function ModernAbout() {
  return <section className={s.modernAbout} id="acerca"><div className={s.shell}>
    <div className={s.modernAboutImage}><Image src="/img/profile2.jpeg" alt="Erick Galeana en su biblioteca" width={758} height={846} sizes="(max-width: 780px) 85vw, 400px"/></div>
    <div><p className={s.kicker}>Sobre el abogado</p><h2>Una conversación clara. Una atención personal.</h2><p>Mi nombre es Erick Galeana. En Justicia y Progresismo me dedico a la asesoría y representación jurídica, con atención a los intereses y derechos de quienes solicitan mis servicios.</p><p>Mi objetivo es que puedas explicar tu situación, entender las alternativas y participar en las decisiones relacionadas con tu asunto.</p><dl className={s.modernFacts}><div><dt>Cédula profesional</dt><dd>13582076</dd></div><div><dt>Ubicación</dt><dd>Acapulco, Guerrero</dd></div></dl><a href={telephone} className={s.textLink}>Comunícate al +52 {phone} <span aria-hidden="true">→</span></a></div>
  </div></section>;
}

export default function ContemporaryPreview() {
  return <div className={s.preview + " " + s.contemporary} lang="es">
    <ModernNav/>
    <main>
      <CategorySelection><ModernHero/><ServiceFinder/></CategorySelection>
      <ModernAbout/>
      <Process variant="contemporanea"/>
      <Preparation variant="contemporanea"/>
      <Testimonials/>
      <FAQ/>
      <ContactBanner/>
      <Contact/>
    </main>
    <PreviewFooter/>
  </div>;
}
