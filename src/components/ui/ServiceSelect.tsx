"use client";

import { type KeyboardEvent, useRef, useState } from "react";
import { useDismissable } from "@/lib/useDismissable";
import styles from "./ServiceSelect.module.css";

type ServiceSelectProps = {
  id: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
  invalid?: boolean;
  describedBy?: string;
};

export default function ServiceSelect({
  id,
  value,
  options,
  onChange,
  invalid = false,
  describedBy,
}: ServiceSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useDismissable(isOpen, wrapperRef, () => setIsOpen(false));

  const selectedIndex = options.indexOf(value);
  const selectedLabel = selectedIndex >= 0 ? options[selectedIndex] : "";

  function open() {
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
    setIsOpen(true);
  }

  function close(focusTrigger = true) {
    setIsOpen(false);
    if (focusTrigger) {
      triggerRef.current?.focus();
    }
  }

  function commit(index: number) {
    onChange(options[index]);
    close();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp": {
        event.preventDefault();

        if (!isOpen) {
          open();
          return;
        }

        const step = event.key === "ArrowDown" ? 1 : -1;
        setActiveIndex(
          (current) => (current + step + options.length) % options.length,
        );
        return;
      }
      case "Home":
        if (isOpen) {
          event.preventDefault();
          setActiveIndex(0);
        }
        return;
      case "End":
        if (isOpen) {
          event.preventDefault();
          setActiveIndex(options.length - 1);
        }
        return;
      case "Enter":
      case " ":
        event.preventDefault();

        if (isOpen) {
          commit(activeIndex);
        } else {
          open();
        }
        return;
      case "Escape":
        if (isOpen) {
          event.preventDefault();
          close();
        }
        return;
      case "Tab":
        if (isOpen) {
          close(false);
        }
        return;
      default:
        return;
    }
  }

  return (
    <div className={styles.wrapper} ref={wrapperRef}>
      <button
        ref={triggerRef}
        id={id}
        name="service"
        type="button"
        className={styles.trigger}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={`${id}-listbox`}
        aria-activedescendant={
          isOpen ? `${id}-option-${activeIndex}` : undefined
        }
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onClick={() => (isOpen ? close() : open())}
        onKeyDown={handleKeyDown}
      >
        <span className={selectedLabel ? styles.value : styles.placeholder}>
          {selectedLabel || "Select a service"}
        </span>
        <svg
          className={styles.chevron}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {isOpen && (
        <ul
          id={`${id}-listbox`}
          className={styles.listbox}
          role="listbox"
          aria-labelledby={id}
        >
          {options.map((option, index) => (
            <li key={option}>
              <button
                id={`${id}-option-${index}`}
                type="button"
                className={styles.option}
                role="option"
                aria-selected={option === selectedLabel}
                data-active={index === activeIndex || undefined}
                onPointerEnter={() => setActiveIndex(index)}
                onClick={() => commit(index)}
              >
                <span>{option}</span>
                {option === selectedLabel && (
                  <svg
                    className={styles.check}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 12.5l5 5L20 6.5" />
                  </svg>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
