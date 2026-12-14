import Image from "next/image";
import type { CSSProperties } from "react";
import type { BioAction, BioClient } from "@/clients/types";
import { ChevronIcon, FacebookIcon, Icon, InstagramIcon, GlobeIcon, PinIcon, RingsIcon, StarIcon, WhatsAppIcon } from "./icons";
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
    "--highlight": t.highlight,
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
          {client.google ? <GoogleRating google={client.google} /> : null}
          {client.proof ? (
            <ul className={styles.proof} aria-label="Destaques">
              {client.proof.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
        </header>

        {client.site ? (
          <a className={styles.site} href={client.site.href} target="_blank" rel="noopener noreferrer">
            <span className={styles.siteIcon}>
              <GlobeIcon />
            </span>
            <span className={styles.siteText}>
              <span className={styles.siteTitle}>{client.site.title}</span>
              <span className={styles.siteDescription}>{client.site.description}</span>
            </span>
            <ChevronIcon />
          </a>
        ) : null}

        <section aria-labelledby="question" className={styles.actions}>
          <h2 id="question" className={styles.question}>
            {client.question}
          </h2>
          {client.actions.map((action, index) => (
            <ActionLink key={action.title} action={action} phone={client.whatsapp} primary={index === 0} />
          ))}
        </section>

        {client.team ? (
          <section aria-labelledby="team" className={styles.team}>
            <h2 id="team" className={styles.teamTitle}>
              Fale direto com a equipe
            </h2>
            {client.team.map((person) => (
              <a
                key={person.phone}
                className={styles.teamLink}
                href={whatsappUrl(person.phone, `Olá ${person.name.split(" ")[0]}! Vim pelo link da bio.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                <span className={styles.teamName}>{person.name}</span>
                <ChevronIcon />
              </a>
            ))}
          </section>
        ) : null}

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
          {client.google?.reviewUrl ? (
            <a className={styles.reviewLink} href={client.google.reviewUrl} target="_blank" rel="noopener noreferrer">
              <StarIcon />
              Avaliar no Google
            </a>
          ) : null}
          <div className={styles.social}>
            <a
              className={styles.socialLink}
              href={`https://www.instagram.com/${client.instagram}/`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram @${client.instagram}`}
            >
              <InstagramIcon />
            </a>
            <a
              className={styles.socialLink}
              href={whatsappUrl(client.whatsapp, "Olá! Vim pelo link da bio.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon />
            </a>
            {client.casamentos ? (
              <a
                className={styles.socialLink}
                href={client.casamentos}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Avaliações no Casamentos.com.br"
              >
                <RingsIcon />
              </a>
            ) : null}
            {client.facebook ? (
              <a
                className={styles.socialLink}
                href={`https://www.facebook.com/${client.facebook}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
            ) : null}
          </div>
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

function GoogleRating({ google }: { google: NonNullable<BioClient["google"]> }) {
  const stars = [0, 1, 2, 3, 4].map((i) => Math.min(1, Math.max(0, google.score - i)));
  return (
    <a
      className={styles.rating}
      href={google.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Nota ${google.score.toLocaleString("pt-BR")} de 5 com ${google.count} avaliações no Google`}
    >
      <span className={styles.stars}>
        {stars.map((fill, i) => (
          <StarIcon key={i} fill={fill} />
        ))}
      </span>
      <span>
        <strong>{google.count} avaliações</strong> no Google
      </span>
    </a>
  );
}
