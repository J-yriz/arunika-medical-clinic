import type { ReactNode } from "react";
import styles from "./ServiceCard.module.css";

type ServiceCardProps = {
  index: string;
  icon: ReactNode;
  title: string;
  description: string;
};

export default function ServiceCard({
  index,
  icon,
  title,
  description,
}: ServiceCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <span className={styles.index} aria-hidden="true">
          {index}
        </span>
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
    </article>
  );
}
