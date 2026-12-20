import Image from "next/image";
import Link from "next/link";
import styles from "./propuestas.module.css";

export default function PropuestasPage() {
  return (
    <main className={styles.selector} lang="es">
      <div className={styles.selectorInner}>
        <p className={styles.kicker}>Justicia y Progresismo</p>
        <h1>Propuestas de diseño</h1>
        <p>Tres alternativas para presentar los servicios jurídicos de Erick Galeana sin cambiar la página actual.</p>
        <div className={styles.selectorGrid}>
          <Link href="/propuestas/editorial" className={styles.selectorCard}>
            <div className={styles.selectorLight}><div><span>ERICK GALEANA</span><strong>Tus derechos.<br />Mi compromiso.</strong></div><Image src="/img/profile2.jpeg" alt="" width={758} height={846} /></div>
            <div className={styles.selectorInfo}><h2>Editorial y personal</h2><p>Marfil, fotografía real y diseño editorial con información detallada.</p><span>Ver propuesta →</span></div>
          </Link>
          <Link href="/propuestas/institucional" className={styles.selectorCard}>
            <div className={styles.selectorDark}><div><span>JUSTICIA Y PROGRESISMO</span><strong>Justicia y<br />Progresismo.</strong></div><Image src="/img/me.png" alt="" width={362} height={561} /></div>
            <div className={styles.selectorInfo}><h2>Clásica e institucional</h2><p>Azul marino y bronce, con una estructura formal y profesional.</p><span>Ver propuesta →</span></div>
          </Link>
          <Link href="/propuestas/contemporanea" className={styles.selectorCard}>
            <div className={styles.selectorModern}><div><span>ERICK GALEANA</span><strong>Asesoría legal para decisiones importantes.</strong></div><div className={styles.selectorVisual}><Image src="/img/pavel5.png" alt="" width={1080} height={1012}/><span>Encuentra tu servicio →</span></div></div>
            <div className={styles.selectorInfo}><h2>Contemporánea y directa</h2><p>Una web centrada en la consulta, con categorías y navegación por servicios.</p><span>Ver propuesta →</span></div>
          </Link>
        </div>
        <Link className={styles.selectorBack} href="/">← Ver la página original</Link>
      </div>
    </main>
  );
}
