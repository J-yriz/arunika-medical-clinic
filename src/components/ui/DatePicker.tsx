"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useDismissable } from "@/lib/useDismissable";
import styles from "./DatePicker.module.css";

type DatePickerProps = {
  id: string;
  value: string;
  onChange: (value: string) => void;
  invalid?: boolean;
  describedBy?: string;
};

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function parseDate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

  if (!match) {
    return null;
  }

  return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
}

function toValue(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${date.getFullYear()}-${month}-${day}`;
}

function formatLabel(date: Date): string {
  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

export default function DatePicker({
  id,
  value,
  onChange,
  invalid = false,
  describedBy,
}: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  /* Today is resolved when the picker opens: reading it during render is unstable in a prerendered client component. */
  const [today, setToday] = useState<string | null>(null);
  const [viewMonth, setViewMonth] = useState<Date | null>(null);
  const selected = useMemo(() => parseDate(value), [value]);
  const minDate = useMemo(() => (today ? parseDate(today) : null), [today]);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useDismissable(isOpen, wrapperRef, () => setIsOpen(false));

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    panelRef.current?.focus();
  }, [isOpen]);

  function toggle() {
    if (isOpen) {
      setIsOpen(false);
      return;
    }

    const now = new Date();
    setToday(toValue(now));
    const base = selected ?? now;
    setViewMonth(new Date(base.getFullYear(), base.getMonth(), 1));
    setIsOpen(true);
  }

  function close() {
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  const shownMonth = viewMonth ?? selected ?? new Date(2000, 0, 1);
  const year = shownMonth.getFullYear();
  const month = shownMonth.getMonth();
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: Array<{ day: number; date: Date } | null> = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => {
      const day = index + 1;

      return { day, date: new Date(year, month, day) };
    }),
  ];

  function shiftMonth(offset: number) {
    setViewMonth(new Date(year, month + offset, 1));
  }

  function selectDate(date: Date) {
    onChange(toValue(date));
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <div
      className={styles.wrapper}
      ref={wrapperRef}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          event.stopPropagation();
          close();
        }
      }}
    >
      <button
        ref={triggerRef}
        id={id}
        name="date"
        type="button"
        className={styles.trigger}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={`${id}-panel`}
        data-invalid={invalid || undefined}
        aria-describedby={describedBy}
        title={selected ? formatLabel(selected) : "Choose a preferred date"}
        onClick={toggle}
      >
        <svg
          className={styles.triggerIcon}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3.5" y="5" width="17" height="15" rx="2" />
          <path d="M8 3.5v3M16 3.5v3M3.5 10h17" />
        </svg>
        <span className={selected ? styles.value : styles.placeholder}>
          {selected ? formatLabel(selected) : "Select a date"}
        </span>
      </button>

      {isOpen && (
        <div
          ref={panelRef}
          id={`${id}-panel`}
          className={styles.panel}
          role="dialog"
          aria-label="Choose a preferred date"
          tabIndex={-1}
        >
          <div className={styles.panelHead}>
            <button
              type="button"
              className={styles.navButton}
              aria-label="Previous month"
              onClick={() => shiftMonth(-1)}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 6l-6 6 6 6" />
              </svg>
            </button>
            <p className={styles.panelTitle} aria-live="polite">
              {MONTHS[month]} {year}
            </p>
            <button
              type="button"
              className={styles.navButton}
              aria-label="Next month"
              onClick={() => shiftMonth(1)}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M10 6l6 6-6 6" />
              </svg>
            </button>
          </div>

          <div className={styles.weekdays} aria-hidden="true">
            {WEEKDAYS.map((weekday) => (
              <span key={weekday}>{weekday.slice(0, 2)}</span>
            ))}
          </div>

          <div className={styles.days} role="grid">
            {cells.map((cell, index) => {
              if (!cell) {
                return <span key={`empty-${index}`} aria-hidden="true" />;
              }

              const isPast = minDate ? cell.date < minDate : false;
              const isSelected = selected
                ? toValue(selected) === toValue(cell.date)
                : false;

              return (
                <button
                  key={cell.day}
                  type="button"
                  className={styles.day}
                  data-selected={isSelected || undefined}
                  disabled={isPast}
                  aria-pressed={isSelected}
                  aria-label={formatLabel(cell.date)}
                  onClick={() => selectDate(cell.date)}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
