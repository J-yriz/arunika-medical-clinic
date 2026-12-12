import AppointmentForm from "@/components/ui/AppointmentForm";
import { CLINIC } from "@/lib/clinic";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section
      id="contact"
      className={styles.contact}
      aria-labelledby="contact-title"
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>CONTACT &amp; APPOINTMENT</p>
          <h2 id="contact-title" className={styles.title}>
            Book Your Appointment
          </h2>
          <p className={styles.description}>
            Schedule a visit with Arunika Medical Clinic. Complete the form
            below and submit your appointment request.
          </p>

          <dl className={styles.info}>
            <div className={styles.infoItem}>
              <span className={styles.infoIcon} aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <div className={styles.infoText}>
                <dt>Clinic Address</dt>
                <dd>{CLINIC.address}</dd>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.infoIcon} aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" />
                </svg>
              </span>
              <div className={styles.infoText}>
                <dt>Phone Number</dt>
                <dd>{CLINIC.phone}</dd>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.infoIcon} aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2.5" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
              </span>
              <div className={styles.infoText}>
                <dt>Email Address</dt>
                <dd>{CLINIC.email}</dd>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.infoIcon} aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3.5 2" />
                </svg>
              </span>
              <div className={styles.infoText}>
                <dt>Opening Hours</dt>
                <dd>
                  {CLINIC.hours[0]}
                  <br />
                  {CLINIC.hours[1]}
                  <br />
                  {CLINIC.hours[2]}
                </dd>
              </div>
            </div>
          </dl>

          <p className={styles.note}>
            This is a demonstration website. All clinic details and appointment
            requests are fictional.
          </p>
        </div>

        <div className={styles.formPanel}>
          <h3 className={styles.formTitle}>Appointment Request</h3>
          <AppointmentForm />
        </div>
      </div>
    </section>
  );
}
