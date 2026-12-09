import Image from "next/image";
import type { CSSProperties } from "react";
import type { BioAction, BioClient } from "@/clients/types";
import { ChevronIcon, Icon, InstagramIcon, PinIcon } from "./icons";
import styles from "./bio-page.module.css";

const CREDIT_URL = "https://isaac-paginas-de-conversao.vercel.app/";

function whatsappUrl(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

function themeStyle(client: BioClient): CSSProperties {
  const t = client.theme;
  return {
    "--bg": t.bg,
    "--surface": t.surface,
    "--text": t.text,
    "--muted": t.muted,
    "--border": t.border,
    "--accent": t.accent,
    "--on-accent": t.onAccent,
    "--accent-soft": t.accentSoft,
    "--heading": t.headingFont === "serif" ? "var(--font-serif)" : "var(--font-rounded)",
    // The display serif loses legibility in a two-line question, so serif themes ask in the body font.
    "--question": t.headingFont === "serif" ? "var(--font-body)" : "var(--font-rounded)",
  } as CSSProperties;
}

export function BioPage({ client }: { client: BioClient }) {
  return (
    <main className={styles.page} style={themeStyle(client)}>
      <div className={`${styles.pattern} ${styles[client.theme.pattern]}`} aria-hidden />
      <div className={styles.column}>
        <header className={styles.header}>
          {client.avatar ? (
            <Image src={client.avatar.src} alt={client.avatar.alt} width={104} height={104} className={styles.avatar} priority />
          ) : (
            <div className={styles.monogram} aria-hidden>
              {client.monogram}
            </div>
          )}
          <h1 className={styles.name}>{client.name}</h1>
          <p className={styles.tagline}>{client.tagline}</p>
          {client.proof ? (
            <ul className={styles.proof} aria-label="Destaques">
              {client.proof.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
        </header>

        <section aria-labelledby="question" className={styles.actions}>
          <h2 id="question" className={styles.question}>
            {client.question}
          </h2>
          {client.actions.map((action, index) => (
            <ActionLink key={action.title} action={action} phone={client.whatsapp} primary={index === 0} />
          ))}
        </section>

        {client.gallery ? (
          <section aria-label={client.galleryLabel ?? "Fotos"} className={styles.gallery}>
            {client.gallery.map((photo) => (
              <Image key={photo.src} src={photo.src} alt={photo.alt} width={346} height={346} className={styles.photo} />
            ))}
          </section>
        ) : null}

        {client.quote ? (
          <figure className={styles.quote}>
            <blockquote>“{client.quote.text}”</blockquote>
            <figcaption>{client.quote.author}</figcaption>
          </figure>
        ) : null}

        <footer className={styles.footer}>
          {client.address ? (
            <a
              className={styles.footerLink}
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(client.address.mapsQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <PinIcon />
              {client.address.label}
            </a>
          ) : null}
          <a className={styles.footerLink} href={`https://www.instagram.com/${client.instagram}/`} target="_blank" rel="noopener noreferrer">
            <InstagramIcon />@{client.instagram}
          </a>
          <a className={styles.credit} href={CREDIT_URL} target="_blank" rel="noopener noreferrer">
            Quer uma página assim? Feita por Isaac
          </a>
        </footer>
      </div>
    </main>
  );
}

function ActionLink({ action, phone, primary }: { action: BioAction; phone: string; primary: boolean }) {
  const href = action.message ? whatsappUrl(phone, action.message) : (action.href ?? "#");
  return (
    <a className={primary ? `${styles.action} ${styles.primary}` : styles.action} href={href} target="_blank" rel="noopener noreferrer">
      <span className={styles.icon}>
        <Icon name={action.icon} />
      </span>
      <span className={styles.actionText}>
        <span className={styles.actionTitle}>{action.title}</span>
        <span className={styles.actionDescription}>{action.description}</span>
      </span>
      <span className={styles.chevron}>
        <ChevronIcon />
      </span>
    </a>
  );
}
