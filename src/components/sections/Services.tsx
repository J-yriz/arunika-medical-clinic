import ServiceCard from "@/components/ui/ServiceCard";
import styles from "./Services.module.css";

const SERVICES = [
  {
    title: "General Consultation",
    description:
      "General health consultations for individuals seeking basic medical guidance.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20 14.5a3.5 3.5 0 0 1-3.5 3.5H9l-4 3v-3.5a3.5 3.5 0 0 1-1-2.4V7.5A3.5 3.5 0 0 1 7.5 4h9A3.5 3.5 0 0 1 20 7.5Z" />
        <path d="M12 8.5v5M9.5 11h5" />
      </svg>
    ),
  },
  {
    title: "Health Check-up",
    description:
      "Routine health examination services to help individuals monitor their general health.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20.5 11.5c0 4.5-8.5 8.5-8.5 8.5S3.5 16 3.5 11.5a4.7 4.7 0 0 1 8.5-2.7 4.7 4.7 0 0 1 8.5 2.7Z" />
        <path d="M6.5 11.5h2.6l1.4-2.5 1.6 4.5 1.3-2h4.1" />
      </svg>
    ),
  },
  {
    title: "Family Healthcare",
    description:
      "Healthcare consultation services intended for individuals and families.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="8.5" cy="8" r="3" />
        <circle cx="16.5" cy="9" r="2.4" />
        <path d="M3.5 19.5v-1a5 5 0 0 1 10 0v1M14.5 15.2a4.2 4.2 0 0 1 6 3.8v0.5" />
      </svg>
    ),
  },
] as const;

export default function Services() {
  return (
    <section
      id="services"
      className={styles.services}
      aria-labelledby="services-title"
    >
      <div className="container">
        <header className={styles.head}>
          <p className={styles.index}>
            <span className={styles.indexNumber}>02</span>
            <span>Services</span>
          </p>
          <div className={styles.headRow}>
            <h2 id="services-title" className={styles.title}>
              Healthcare services for everyone.
            </h2>
            <p className={styles.description}>
              Explore our healthcare services designed to support your everyday
              well-being.
            </p>
          </div>
        </header>

        <ul className={styles.grid}>
          {SERVICES.map((service, index) => (
            <li key={service.title} className={styles.item}>
              <ServiceCard
                index={String(index + 1).padStart(2, "0")}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
