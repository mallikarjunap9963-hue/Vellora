import { Share2 } from "lucide-react";
import styles from "./social.module.css";

const channels = [
  {
    name: "Instagram", url: process.env.NEXT_PUBLIC_INSTAGRAM_URL,
    icon: <g fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4.6"/><circle cx="18" cy="6" r="1.25" fill="currentColor" stroke="none"/></g>,
  },
  {
    name: "Facebook", url: process.env.NEXT_PUBLIC_FACEBOOK_URL,
    icon: <path d="M14 23V13.5h3.3l.5-3.8H14V7.3c0-1.1.4-1.9 2-1.9h2V2a26 26 0 0 0-3.1-.2c-3.2 0-5.3 1.9-5.3 5.4v2.5H6v3.8h3.6V23Z"/>,
  },
  {
    name: "WhatsApp", url: process.env.NEXT_PUBLIC_WHATSAPP_URL,
    icon: <>
      <path fill="none" stroke="currentColor" strokeWidth="1.9" d="M3.8 17.2A9.8 9.8 0 1 1 7.1 20.5L2.3 22Z"/>
      <path d="M8.7 6.7c-.9 0-1.9 1.5-1.9 2.8 0 2.8 4.5 7.6 8.1 7.6 1.5 0 2.7-1 2.7-2.4 0-.3-2.7-1.7-3-1.5l-1.2 1.4a8 8 0 0 1-3.9-3.6l1-1.3c.2-.3-.9-2.8-1.1-3Z"/>
    </>,
  },
  {
    name: "YouTube", url: process.env.NEXT_PUBLIC_YOUTUBE_URL,
    icon: <path fillRule="evenodd" d="M12 4C2 4 1 4 1 12s1 8 11 8 11 0 11-8S22 4 12 4Zm-2.2 4.4 6.1 3.6-6.1 3.6Z"/>,
  },
];

export function SocialLinks({footer = false}: {footer?: boolean}) {
  const links = channels.map(({name,url,icon}) => (
    <a key={name} href={url || "#enquiry"} target={url ? "_blank" : undefined}
      rel={url ? "noopener noreferrer" : undefined}
      title={footer ? (url ? name : name + " · Enquire") : undefined}
      aria-label={url ? name : name + " – contact Vellora via enquiry form"}>
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{icon}</svg>
      {!footer && <span>{url ? name : name + " · Enquire"}</span>}
    </a>
  ));
  if (footer) return <div role="group" aria-label="Social media" className={styles.footerLinks}>{links}</div>;
  return <aside aria-label="Social media" className={styles.social}>
    <div className={styles.desktop}>{links}</div>
    <details>
      <summary aria-label="Social media links"><Share2 size={19}/></summary>
      <div>{links}</div>
    </details>
  </aside>;
}
