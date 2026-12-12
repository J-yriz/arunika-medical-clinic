export const MESSAGE_MAX_LENGTH = 500;

export const SERVICE_OPTIONS = [
  "General Consultation",
  "Health Check-up",
  "Family Healthcare",
] as const;

export const FIELD_ORDER = [
  "fullName",
  "email",
  "phone",
  "service",
  "date",
  "message",
] as const;

export type FieldName = (typeof FIELD_ORDER)[number];
export type FormValues = Record<FieldName, string>;
export type FormErrors = Partial<Record<FieldName, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const PHONE_PATTERN = /^(?:62|0)\d{7,13}$/;

export function emptyFormValues(): FormValues {
  return {
    fullName: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    message: "",
  };
}

export function localDateString(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function isValidPhone(value: string): boolean {
  const digits = value.replace(/[\s().-]/g, "").replace(/^\+/, "");

  return PHONE_PATTERN.test(digits);
}

function isRealDate(value: string): boolean {
  const match = DATE_PATTERN.exec(value);

  if (!match) {
    return false;
  }

  const [, year, month, day] = match;
  const parsed = new Date(Number(year), Number(month) - 1, Number(day));

  return (
    parsed.getFullYear() === Number(year) &&
    parsed.getMonth() === Number(month) - 1 &&
    parsed.getDate() === Number(day)
  );
}

export function validateForm(
  values: FormValues,
  today = localDateString(),
): FormErrors {
  const errors: FormErrors = {};

  const fullName = values.fullName.trim();
  if (!fullName) {
    errors.fullName = "Enter your full name.";
  } else if (fullName.length < 2) {
    errors.fullName = "Full name must be at least 2 characters.";
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = "Enter your email address.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email address, such as name@example.com.";
  }

  const phone = values.phone.trim();
  if (!phone) {
    errors.phone = "Enter your phone number.";
  } else if (!isValidPhone(phone)) {
    errors.phone =
      "Enter a valid phone number, such as 0812 3456 7890 or +62 812 3456 7890.";
  }

  if (!values.service) {
    errors.service = "Select a service.";
  } else if (!(SERVICE_OPTIONS as readonly string[]).includes(values.service)) {
    errors.service = "Select one of the available services.";
  }

  const preferredDate = values.date.trim();
  if (!preferredDate) {
    errors.date = "Choose a preferred date.";
  } else if (!isRealDate(preferredDate)) {
    errors.date = "Enter a valid date.";
  } else if (preferredDate < today) {
    errors.date = "Preferred date cannot be in the past.";
  }

  if (values.message.length > MESSAGE_MAX_LENGTH) {
    errors.message = `Message must be ${MESSAGE_MAX_LENGTH} characters or fewer.`;
  }

  return errors;
}
