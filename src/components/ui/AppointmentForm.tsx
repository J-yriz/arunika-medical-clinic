"use client";

import { type FormEvent, useRef, useState } from "react";
import DatePicker from "@/components/ui/DatePicker";
import ServiceSelect from "@/components/ui/ServiceSelect";
import {
  emptyFormValues,
  FIELD_ORDER,
  type FieldName,
  type FormErrors,
  type FormValues,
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

  function updateField(field: FieldName, value: string) {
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
      <p className={styles.legendText}>
        Fields marked with an asterisk (<span aria-hidden="true">*</span>) are
        required.
      </p>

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
          onChange={(event) => updateField("fullName", event.target.value)}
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
          onChange={(event) => updateField("email", event.target.value)}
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
          onChange={(event) => updateField("phone", event.target.value)}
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
        <ServiceSelect
          id={FIELD_IDS.service}
          value={values.service}
          options={SERVICE_OPTIONS}
          onChange={(value) => updateField("service", value)}
          invalid={Boolean(errors.service)}
          describedBy={describe("service")}
        />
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
        <DatePicker
          id={FIELD_IDS.date}
          value={values.date}
          onChange={(value) => updateField("date", value)}
          invalid={Boolean(errors.date)}
          describedBy={describe("date")}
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
          onChange={(event) => updateField("message", event.target.value)}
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
