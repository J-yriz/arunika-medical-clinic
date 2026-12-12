export const CLINIC = {
  name: "Arunika Medical Clinic",
  tagline: "Modern Family Healthcare",
  description:
    "Providing accessible and professional healthcare services for individuals and families.",
  address: "Jl. Pemuda No. 88, Semarang, Indonesia",
  phone: "+62 24 5550 1234",
  email: "hello@arunikamedical.example",
  hours: [
    "Monday – Friday: 08.00 – 20.00",
    "Saturday: 08.00 – 16.00",
    "Sunday: Closed",
  ],
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
] as const;
