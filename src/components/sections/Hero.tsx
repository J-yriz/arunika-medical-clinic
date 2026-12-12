import Image from "next/image";
import { CLINIC } from "@/lib/clinic";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <p className={styles.index}>
            <span className={styles.indexNumber}>01</span>
            <span>Clinic profile</span>
          </p>
          <h1 id="hero-title" className={styles.title}>
            Your Health, Our Priority.
          </h1>
          <p className={styles.description}>
            Professional healthcare services designed to care for you and your
            family.
          </p>
          <div className={styles.actions}>
            <a className={styles.primaryCta} href="#contact">
              Book an Appointment
            </a>
            <a className={styles.secondaryCta} href="#services">
              Explore Our Services
            </a>
          </div>

          <dl className={styles.facts}>
            <div className={styles.fact}>
              <dt>Location</dt>
              <dd>Semarang, Indonesia</dd>
            </div>
            <div className={styles.fact}>
              <dt>Weekday hours</dt>
              <dd>{CLINIC.hours[0]}</dd>
            </div>
          </dl>
        </div>

        <div className={styles.visual}>
          <div className={styles.imageFrame}>
            <Image
              src="/images/hero-consultation.webp"
              alt="Doctor speaking with a patient during a consultation in a modern clinic"
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 768px) 500px, calc(100vw - 40px)"
              className={styles.image}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
