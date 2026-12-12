"use client";

import {
  type ChangeEvent,
  type FormEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  emptyFormValues,
  FIELD_ORDER,
  type FieldName,
  type FormErrors,
  type FormValues,
  localDateString,
  MESSAGE_MAX_LENGTH,
  SERVICE_OPTIONS,
  validateForm,
} from "@/lib/validation";
import styles from "./AppointmentForm.module.css";

const FIELD_IDS: Record<FieldName, string> = {
  fullName: "full-name",
  email: "email",
  phone: "phone",
  service: "service",
  date: "preferred-date",
  message: "message",
};

const SUCCESS_MESSAGE =
  "Your demonstration appointment request has been submitted successfully. No real appointment has been booked and no information has been sent or stored.";

export default function AppointmentForm() {
  const [values, setValues] = useState<FormValues>(emptyFormValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const dateInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (dateInputRef.current) {
      dateInputRef.current.min = localDateString();
    }
  }, []);

  function handleChange(field: FieldName) {
    return (
      event: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      const { value } = event.target;

      setValues((current) => ({ ...current, [field]: value }));
      setIsSubmitted(false);
      setErrors((current) => {
        if (!current[field]) {
          return current;
        }

        const next = { ...current };
        delete next[field];

        return next;
      });
    };
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateForm(values);
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      setIsSubmitted(false);
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();

      return;
    }

    setValues(emptyFormValues());
    setIsSubmitted(true);
  }

  function describe(field: FieldName): string | undefined {
    const describedBy: string[] = [];

    if (errors[field]) {
      describedBy.push(`${FIELD_IDS[field]}-error`);
    }

    if (field === "message") {
      describedBy.push("message-help");
    }

    return describedBy.length > 0 ? describedBy.join(" ") : undefined;
  }

  return (
    <form
      ref={formRef}
      className={styles.form}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className={styles.legend}>
        <p className={styles.legendText}>
          Fields marked with an asterisk (<span aria-hidden="true">*</span>) are
          required.
        </p>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={FIELD_IDS.fullName}>
          Full Name{" "}
          <span className={styles.required} aria-hidden="true">
            *
          </span>
        </label>
        <input
          id={FIELD_IDS.fullName}
          name="fullName"
          type="text"
          className={styles.input}
          value={values.fullName}
          onChange={handleChange("fullName")}
          aria-invalid={errors.fullName ? "true" : undefined}
          aria-describedby={describe("fullName")}
          autoComplete="name"
          required
        />
        {errors.fullName && (
          <p id={`${FIELD_IDS.fullName}-error`} className={styles.error}>
            {errors.fullName}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={FIELD_IDS.email}>
          Email Address{" "}
          <span className={styles.required} aria-hidden="true">
            *
          </span>
        </label>
        <input
          id={FIELD_IDS.email}
          name="email"
          type="email"
          className={styles.input}
          value={values.email}
          onChange={handleChange("email")}
          aria-invalid={errors.email ? "true" : undefined}
          aria-describedby={describe("email")}
          autoComplete="email"
          required
        />
        {errors.email && (
          <p id={`${FIELD_IDS.email}-error`} className={styles.error}>
            {errors.email}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={FIELD_IDS.phone}>
          Phone Number{" "}
          <span className={styles.required} aria-hidden="true">
            *
          </span>
        </label>
        <input
          id={FIELD_IDS.phone}
          name="phone"
          type="tel"
          className={styles.input}
          value={values.phone}
          onChange={handleChange("phone")}
          aria-invalid={errors.phone ? "true" : undefined}
          aria-describedby={describe("phone")}
          autoComplete="tel"
          required
        />
        {errors.phone && (
          <p id={`${FIELD_IDS.phone}-error`} className={styles.error}>
            {errors.phone}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={FIELD_IDS.service}>
          Service{" "}
          <span className={styles.required} aria-hidden="true">
            *
          </span>
        </label>
        <select
          id={FIELD_IDS.service}
          name="service"
          className={styles.input}
          value={values.service}
          onChange={handleChange("service")}
          aria-invalid={errors.service ? "true" : undefined}
          aria-describedby={describe("service")}
          required
        >
          <option value="">Select a service</option>
          {SERVICE_OPTIONS.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
        {errors.service && (
          <p id={`${FIELD_IDS.service}-error`} className={styles.error}>
            {errors.service}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={FIELD_IDS.date}>
          Preferred Date{" "}
          <span className={styles.required} aria-hidden="true">
            *
          </span>
        </label>
        <input
          id={FIELD_IDS.date}
          name="date"
          type="date"
          ref={dateInputRef}
          className={styles.input}
          value={values.date}
          onChange={handleChange("date")}
          aria-invalid={errors.date ? "true" : undefined}
          aria-describedby={describe("date")}
          required
        />
        {errors.date && (
          <p id={`${FIELD_IDS.date}-error`} className={styles.error}>
            {errors.date}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={FIELD_IDS.message}>
          Message
        </label>
        <textarea
          id={FIELD_IDS.message}
          name="message"
          className={`${styles.input} ${styles.textarea}`}
          value={values.message}
          onChange={handleChange("message")}
          aria-invalid={errors.message ? "true" : undefined}
          aria-describedby={describe("message")}
          rows={4}
        />
        <p id="message-help" className={styles.help}>
          Optional. {values.message.length}/{MESSAGE_MAX_LENGTH} characters.
        </p>
        {errors.message && (
          <p id={`${FIELD_IDS.message}-error`} className={styles.error}>
            {errors.message}
          </p>
        )}
      </div>

      <button type="submit" className={styles.submit}>
        Submit Appointment Request
      </button>

      <div className={styles.live} role="status" aria-live="polite">
        {isSubmitted ? (
          <p className={styles.success}>{SUCCESS_MESSAGE}</p>
        ) : null}
      </div>
    </form>
  );
}
