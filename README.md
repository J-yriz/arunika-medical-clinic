# Arunika Medical Clinic

Responsive single-page website for a fictional medical clinic in Semarang, Indonesia. The website introduces the clinic, presents three healthcare services, and provides a demonstration appointment request form.

Day 3 — Final Submission Preparation. Website implementation is complete, and Task 3.1 QA passed. Appointment requests are demonstration-only and are never sent or stored.

## Assessment Information

| Item            | Detail                                                                            |
| --------------- | --------------------------------------------------------------------------------- |
| Project         | Arunika Medical Clinic                                                            |
| Assessment      | WEB-051 — Individual Web Development Assessment                                   |
| Project type    | Fictional clinic business website                                                 |
| Framework       | Next.js 16.5.1 (App Router)                                                       |
| Language        | TypeScript 5.9.3                                                                  |
| Package manager | Yarn 1.22.22                                                                      |
| GitHub          | [J-yriz/arunika-medical-clinic](https://github.com/J-yriz/arunika-medical-clinic) |
| Status          | Day 3 — Final Submission Preparation; Task 3.1 QA passed                          |

## Technology Stack

| Technology | Version / Purpose                        |
| ---------- | ---------------------------------------- |
| Next.js    | 16.5.1 — App Router, Turbopack           |
| React      | 19.3.1                                   |
| React DOM  | 19.3.1                                   |
| TypeScript | 5.9.3 — strict mode                      |
| ESLint     | 10.16.0 with `eslint-config-next` 16.5.1 |
| Biome      | 2.4.2 — formatting                       |
| Yarn       | 1.22.22                                  |

Next.js minimum Node.js version: `20.9.0`.

## Features

Implemented:

- Global design system with approved colors, Inter typography, spacing, container, radius, shadow, and motion tokens.
- Responsive navbar with desktop links, mobile menu, and appointment CTA.
- Hero section with approved content, CTA links, and a responsive clinic image.
- Services section with exactly three cards: General Consultation, Health Check-up, and Family Healthcare.
- Contact section with fictional clinic details and a two-column desktop layout.
- Appointment request form with controlled React state and client-side validation for name, email, Indonesian phone formats, service, preferred date, and message length.
- Footer with clinic identity, quick links, contact information, dynamic copyright year, and demonstration disclosure.
- Anchors for `#home`, `#services`, and `#contact` with sticky-header-aware scrolling.

Demonstration behavior:

- Valid submissions show a confirmation message and reset the form.
- No emails, messages, external APIs, database, or storage are used.
- No submitted information is transmitted or persisted.
- No real appointment is booked.

## Project Structure

```text
.
├── docs/
│   ├── business-brief.md
│   ├── implementation-notes.md
│   ├── layout-specification.md
│   ├── prd.md
│   └── sitemap-content-outline.md
├── public/
│   ├── icons/
│   └── images/
├── screenshots/
│   ├── contact-1280.png
│   ├── contact-360.png
│   ├── contact-success.png
│   ├── contact-validation.png
│   ├── final-1280.png
│   ├── final-360.png
│   ├── final-768.png
│   ├── hero-1280.png
│   ├── hero-360.png
│   ├── navbar-1280.png
│   ├── navbar-360-closed.png
│   ├── navbar-360-focus.png
│   ├── navbar-360-open.png
│   ├── services-1280.png
│   └── services-360.png
├── src/
│   ├── app/
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Footer.module.css
│   │   │   ├── Footer.tsx
│   │   │   ├── Navbar.module.css
│   │   │   └── Navbar.tsx
│   │   ├── sections/
│   │   │   ├── Contact.module.css
│   │   │   ├── Contact.tsx
│   │   │   ├── Hero.module.css
│   │   │   ├── Hero.tsx
│   │   │   ├── Services.module.css
│   │   │   └── Services.tsx
│   │   └── ui/
│   │       ├── AppointmentForm.module.css
│   │       ├── AppointmentForm.tsx
│   │       ├── ServiceCard.module.css
│   │       └── ServiceCard.tsx
│   └── lib/
│       ├── clinic.ts
│       └── validation.ts
├── .gitignore
├── AGENTS.md
├── biome.json
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── README.md
├── tsconfig.json
└── yarn.lock
```

## Installation Instructions

Requirements: Node.js `20.9.0` or newer and Yarn `1.22.22`.

```bash
git clone https://github.com/J-yriz/arunika-medical-clinic.git
cd arunika-medical-clinic
yarn install
```

## Development Commands

| Command          | Purpose                                                 |
| ---------------- | ------------------------------------------------------- |
| `yarn dev`       | Start the development server at `http://localhost:3000` |
| `yarn build`     | Create a production build                               |
| `yarn start`     | Serve the production build                              |
| `yarn lint`      | Run ESLint                                              |
| `yarn lint:fix`  | Run ESLint and apply safe fixes                         |
| `yarn typecheck` | Run the TypeScript compiler without emitting files      |
| `yarn format`    | Format files with Biome                                 |

## Testing Instructions

Run the static checks:

```bash
yarn lint
yarn typecheck
yarn build
```

Start the production server and verify the page:

```bash
yarn start
```

Manual checks performed at `360px`, `768px`, and `1280px`:

- No horizontal overflow at any tested width.
- Navbar, Hero, Services, Contact, and Footer each render exactly once.
- `#home`, `#services`, and `#contact` navigation works from the navbar, footer, and hero CTA.
- Section headings are not obscured by the sticky navbar after anchor navigation.
- Appointment form rejects empty fields, invalid email, invalid phone, missing service, past dates, and messages over 500 characters.
- Valid submissions show the demonstration confirmation and reset the form.
- Keyboard navigation reaches all links and form controls with visible focus indicators.

## Quality Assurance (Task 3.1)

QA was run on 11 December 2026 against the production build served with `yarn start`.

| Area                                      | Result                                                                                                   |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `yarn lint`                               | Pass                                                                                                     |
| `yarn typecheck`                          | Pass                                                                                                     |
| `yarn build`                              | Pass, no warnings; `/` statically prerendered                                                            |
| Functional flows                          | Pass: navbar, mobile menu, hero, services, contact, form, footer                                         |
| Form validation                           | Pass: required fields, name trim, email, Indonesian phone, service whitelist, dates, 500-character limit |
| Responsive at 360x800, 768x1024, 1280x900 | Pass: no horizontal overflow, no off-screen or overlapping content                                       |
| Anchors                                   | Pass: all 11 same-page links resolve; headings clear the sticky header                                   |
| Accessibility                             | Pass: heading order, labels, keyboard order, focus indicators, ARIA, alt text, contrast, reduced motion  |
| Console and network                       | 0 errors, 0 hydration warnings, all requests `200`                                                       |
| Privacy                                   | 0 network requests, 0 storage writes, and 0 logs on form submission                                      |

Chrome can log a Hero image preload warning after resizing an open page across breakpoints, because the browser keeps the previously selected image candidate while the preload uses the new candidate. Clean loads at `360px` and `1280px` request exactly one matching image and log no warning, so no code change was made. Full details are in `docs/implementation-notes.md` section 11.

## Project Documentation

| Document                                                     | Purpose                                                          |
| ------------------------------------------------------------ | ---------------------------------------------------------------- |
| [Business Brief](docs/business-brief.md)                     | Business identity, audience, services, scope, and constraints    |
| [Sitemap & Content Outline](docs/sitemap-content-outline.md) | Page sections, navigation, footer, and form fields               |
| [Layout Specification](docs/layout-specification.md)         | Color palette, typography, desktop/mobile layouts, accessibility |
| [Product Requirements Document](docs/prd.md)                 | Functional, non-functional, and acceptance requirements          |
| [Implementation Notes](docs/implementation-notes.md)         | Implementation decisions, verification results, and status log   |

## Known Limitations

- Appointment requests are fictional and demonstration-only.
- No backend, database, authentication, or external service is used.
- The preferred date field uses the browser's native date control, so its displayed format follows the browser locale while the value remains `YYYY-MM-DD`.
- Chrome may log the Hero image preload warning described above after resizing across breakpoints; it has no functional impact.

All business information, contact details, and visual content are fictional and intended for demonstration only.
