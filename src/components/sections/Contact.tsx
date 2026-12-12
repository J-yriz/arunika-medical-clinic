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
          <p className={styles.index}>
            <span className={styles.indexNumber}>03</span>
            <span>Appointments</span>
          </p>
          <h2 id="contact-title" className={styles.title}>
            Book your appointment.
          </h2>
          <p className={styles.description}>
            Schedule a visit with Arunika Medical Clinic. Complete the form
            below and submit your appointment request.
          </p>

          <dl className={styles.info}>
            <div className={styles.infoRow}>
              <dt>Clinic address</dt>
              <dd>{CLINIC.address}</dd>
            </div>
            <div className={styles.infoRow}>
              <dt>Phone number</dt>
              <dd>{CLINIC.phone}</dd>
            </div>
            <div className={styles.infoRow}>
              <dt>Email address</dt>
              <dd>{CLINIC.email}</dd>
            </div>
            <div className={styles.infoRow}>
              <dt>Opening hours</dt>
              <dd>
                {CLINIC.hours[0]}
                <br />
                {CLINIC.hours[1]}
                <br />
                {CLINIC.hours[2]}
              </dd>
            </div>
          </dl>

          <p className={styles.note}>
            This is a demonstration website. All clinic details and appointment
            requests are fictional.
          </p>
        </div>

        <div className={styles.formPanel}>
          <h3 className={styles.formTitle}>Appointment request</h3>
          <AppointmentForm />
        </div>
      </div>
    </section>
  );
}
