import Image from "next/image";
import Link from "next/link";
import styles from "./propuestas.module.css";

export default function PropuestasPage() {
  return (
    <main className={styles.selector} lang="es">
      <div className={styles.selectorInner}>
        <p className={styles.kicker}>Justicia y Progresismo</p>
        <h1>Propuestas de diseño</h1>
        <p>Dos alternativas para presentar los servicios jurídicos de Erick Galeana sin cambiar la página actual.</p>
        <div className={styles.selectorGrid}>
          <Link href="/propuestas/editorial" className={styles.selectorCard}>
            <div className={styles.selectorLight}><div><span>ERICK GALEANA</span><strong>Tus derechos.<br />Mi compromiso.</strong></div><Image src="/img/profile2.jpeg" alt="" width={758} height={846} /></div>
            <div className={styles.selectorInfo}><h2>Editorial y personal</h2><p>Marfil, retrato real y composición minimalista.</p><span>Ver propuesta →</span></div>
          </Link>
          <Link href="/propuestas/institucional" className={styles.selectorCard}>
            <div className={styles.selectorDark}><div><span>JUSTICIA Y PROGRESISMO</span><strong>Justicia y<br />Progresismo.</strong></div><Image src="/img/me.png" alt="" width={362} height={561} /></div>
            <div className={styles.selectorInfo}><h2>Clásica e institucional</h2><p>Azul marino, bronce y servicios bien estructurados.</p><span>Ver propuesta →</span></div>
          </Link>
        </div>
        <Link className={styles.selectorBack} href="/">← Ver la página original</Link>
      </div>
    </main>
  );
}
