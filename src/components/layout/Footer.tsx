import { cacheLife } from "next/cache";
import { CLINIC, NAV_LINKS } from "@/lib/clinic";
import styles from "./Footer.module.css";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");

  return new Date().getFullYear();
}

export default async function Footer() {
  const currentYear = await getCurrentYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <h2 className="sr-only">Site footer</h2>

        <div className={styles.grid}>
          <div className={styles.brandColumn}>
            <a
              className={styles.brand}
              href="#home"
              aria-label="Arunika Medical Clinic home"
            >
              <span className={styles.brandMark} aria-hidden="true">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M12 5v14M5 12h14"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className={styles.brandText}>
                <span className={styles.brandName}>{CLINIC.name}</span>
                <span className={styles.brandTagline}>{CLINIC.tagline}</span>
              </span>
            </a>

            <p className={styles.description}>{CLINIC.description}</p>
          </div>

          <nav className={styles.column} aria-labelledby="footer-links-title">
            <h3 id="footer-links-title" className={styles.columnTitle}>
              Quick Links
            </h3>
            <ul className={styles.linkList}>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a className={styles.link} href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.column}>
            <h3 className={styles.columnTitle}>Contact Information</h3>
            <address className={styles.contact}>
              <p>{CLINIC.address}</p>
              <p>
                <span className={styles.contactLabel}>Phone:</span>{" "}
                {CLINIC.phone}
              </p>
              <p>
                <span className={styles.contactLabel}>Email:</span>{" "}
                {CLINIC.email}
              </p>
              <p>
                <span className={styles.contactLabel}>Opening hours:</span>
                <br />
                {CLINIC.hours[0]}
                <br />
                {CLINIC.hours[1]}
                <br />
                {CLINIC.hours[2]}
              </p>
            </address>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {currentYear} {CLINIC.name}. All rights reserved.
          </p>
          <p>Fictional demonstration website. Not a real medical clinic.</p>
        </div>
      </div>
    </footer>
  );
}
