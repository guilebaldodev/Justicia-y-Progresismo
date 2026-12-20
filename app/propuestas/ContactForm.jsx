"use client";

import { useState } from "react";
import styles from "./propuestas.module.css";

const empty = { name: "", surname: "", email: "", phone: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [sending, setSending] = useState(false);

  function update(event) {
    setForm(previous => ({ ...previous, [event.target.name]: event.target.value }));
    if (status.message) setStatus({ type: "", message: "" });
  }

  async function submit(event) {
    event.preventDefault();
    if (sending) return;
    if (Object.values(form).some(value => !value.trim())) {
      setStatus({ type: "error", message: "Por favor, completa todos los campos." });
      return;
    }
    setSending(true);
    setStatus({ type: "", message: "" });
    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error("No se pudo enviar");
      const result = await response.json();
      if (!result.success) throw new Error("No se pudo enviar");
      setForm(empty);
      setStatus({ type: "success", message: "Tu mensaje se ha enviado correctamente." });
    } catch {
      setStatus({ type: "error", message: "No se pudo enviar el mensaje. Inténtalo nuevamente o contáctame por WhatsApp." });
    } finally {
      setSending(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={submit}>
      <div className={styles.fields}>
        <label>Nombre<input name="name" autoComplete="given-name" required maxLength={100} value={form.name} onChange={update} /></label>
        <label>Apellidos<input name="surname" autoComplete="family-name" required maxLength={100} value={form.surname} onChange={update} /></label>
        <label>Correo electrónico<input name="email" type="email" autoComplete="email" required maxLength={254} value={form.email} onChange={update} /></label>
        <label>Teléfono<input name="phone" type="tel" autoComplete="tel" required maxLength={25} value={form.phone} onChange={update} /></label>
        <label className={styles.fullField}>¿En qué puedo ayudarte?<textarea name="message" required rows={4} maxLength={2000} value={form.message} onChange={update} placeholder="Cuéntame brevemente tu situación." /></label>
      </div>
      <p className={styles.formNote}>Evita incluir documentos o información confidencial en este primer mensaje.</p>
      <button type="submit" className={styles.primaryButton} disabled={sending}>{sending ? "Enviando…" : "Enviar consulta"} <span aria-hidden="true">→</span></button>
      {status.message && <p role="status" className={status.type === "error" ? styles.error : styles.success}>{status.message}</p>}
    </form>
  );
}
