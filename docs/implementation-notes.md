# Implementation Notes — Arunika Medical Clinic

**Project:** WEB-051 Individual Technical Assessment  
**Document:** Implementation Notes  
**Status:** Final Submission Preparation
**Last Updated:** 12 December 2026
**GitHub repository:** <https://github.com/J-yriz/arunika-medical-clinic> (`main`)
**Publication:** Source code published to GitHub.

---

## 1. Project Overview

Arunika Medical Clinic is a fictional single-page clinic website built with Next.js and TypeScript. The website introduces the clinic, presents three healthcare services, and provides a demonstration appointment request form.

**Implementation status:** Day 3 — Final Submission Preparation. Website implementation, Task 3.1 QA, and GitHub publication are complete.

Reference documents:

- `docs/business-brief.md`
- `docs/sitemap-content-outline.md`
- `docs/layout-specification.md`
- `docs/prd.md`

---

## 2. Technology Stack

| Technology | Version / Role                           | Status     |
| ---------- | ---------------------------------------- | ---------- |
| Next.js    | 16.5.1 — App Router                      | Installed  |
| React      | 19.3.1                                   | Installed  |
| TypeScript | 5.9.3                                    | Installed  |
| Yarn       | 1.22.22 — package manager                | Installed  |
| ESLint     | 10.16.0 with `eslint-config-next` 16.5.1 | Configured |
| Biome      | 2.4.2 — formatter                        | Configured |
| Node.js    | 26.12.1 — local environment              | Installed  |

The existing Next.js project was reused. ESLint was added because the PRD and assessment requirements specify ESLint; Biome remains for code formatting.

### Image Assets

- `public/images/hero-consultation.webp` — Pexels photo 4266936 by Cedric Fauntleroy, cropped to a 9:10 ratio and converted to WebP. Source: <https://www.pexels.com/photo/a-doctor-talking-to-a-patient-while-holding-a-tablet-4266936/>. Used under the Pexels license.

---

## 3. Architecture Decisions

- Use the Next.js App Router with the root route (`/`) as the single page.
- Use section anchors (`#home`, `#services`, `#contact`) for navigation instead of additional routes.
- Keep the website client-side only. No backend, database, authentication, or external API.
- Organize components under the approved layout, section, and UI directories.
- Keep all content and contact details fictional.
- Use global CSS variables for design tokens and CSS Modules for component styles.
- Keep `Navbar` and `AppointmentForm` as client components. The page shell, Hero, Services, Contact content, and Footer remain server-rendered.
- Keep form validation in a framework-free `lib/validation.ts` module so the rules are reusable and testable.
- Keep shared clinic content in `lib/clinic.ts` so the Contact section and Footer cannot show conflicting details.
- Render the Footer from the root layout so it appears once on every route.

**Pending decisions:** None for Day 2.

---

## 4. Component Structure

The approved target structure is:

```text
src/
├── app/
├── components/
│   ├── layout/       # Navbar, Footer
│   ├── sections/     # Hero, Services, Contact
│   └── ui/           # Button, ServiceCard, AppointmentForm
└── lib/              # validation utilities
```

**Status:** `Navbar` implemented with `Navbar.module.css`. `Hero` implemented with `Hero.module.css`. `Services` implemented with `Services.module.css`. `ServiceCard` implemented in `ui/` with `ServiceCard.module.css`. `Contact` implemented with `Contact.module.css`. `AppointmentForm` implemented in `ui/` with `AppointmentForm.module.css`. `Footer` implemented in `layout/` with `Footer.module.css`. Validation rules live in `src/lib/validation.ts`; shared clinic content lives in `src/lib/clinic.ts`. `Footer` is mounted once in `src/app/layout.tsx`.

---

## 5. Responsive Implementation

Approved requirements:

- Mobile-first behavior with a main breakpoint at `768px`.
- Desktop container maximum width: `1120px`.
- Mobile horizontal padding: `20px`.
- Section spacing: `80px` desktop, `56px` mobile.
- Required viewports: `360px` and `1280px`.
- No horizontal overflow.

**Status:** Navbar responsive behavior verified at `360px` and `1280px`. Hero verified at `360px`, `768px`, and `1280px` with no horizontal overflow. Services verified at `360px` (single column), `768px` and `1280px` (three equal columns) with no horizontal overflow. Contact verified at `360px` (single column, contact information before the form) and `768px`/`1280px` (two columns) with no horizontal overflow and a full-width submit button on mobile. Footer verified at `360px` (single column), `768px` (two columns, identity above), and `1280px` (three columns) with no horizontal overflow.

---

## 6. Form Validation Approach

The appointment form validates with controlled React state and a pure validator in `src/lib/validation.ts`:

- Required fields: full name, email, phone, preferred date, service.
- Full name: at least 2 characters after trimming.
- Email format.
- Indonesian phone format (`08…`, `62…`, or `+62…`) after stripping spaces, dots, dashes, and parentheses; alphabetic characters are rejected.
- Service must be one of the three approved services.
- Preferred date: valid calendar date and not before the local current date.
- Optional message: maximum 500 characters with a live character counter.
- Field-level errors are linked with `aria-describedby`, invalid fields receive `aria-invalid`, and focus moves to the first invalid field.
- Valid submission shows a `role="status"` confirmation, then resets the form.

**Status:** Implemented and tested for empty, invalid, and valid submissions. No validation library or new dependency has been added.

---

## 7. Accessibility Considerations

Planned requirements:

- Semantic HTML5 and a logical heading hierarchy.
- Keyboard-operable navigation, including the mobile menu.
- Visible focus indicators.
- Explicit labels tied to every form input.
- Meaningful image alternative text.
- Sufficient color contrast.

**Status:** Navbar accessibility verified: semantic navigation, `aria-expanded`/`aria-controls`, keyboard operation, Escape-to-close with focus return, visible focus styles. Hero verified: semantic section, single `h1`, meaningful image alt text, keyboard-focusable CTA links, visible focus outlines, and passing text contrast. Services verified: semantic section labelled by its `h2`, `h2`/`h3` heading order, decorative icons hidden with `aria-hidden`, and non-interactive cards. Contact and form verified: semantic section labelled by its `h2`, visible label for every field, required fields marked and exposed with `required`, error text linked through `aria-describedby` and `aria-invalid`, first-invalid focus management, success announcement through a polite `role="status"` live region, keyboard tab order through all fields and the submit button, visible focus outlines, and passing text contrast (error text 6.54:1, muted text 5.45:1, button text 11.64:1). Footer verified: semantic `footer`/`contentinfo`, visually hidden `h2`, `h3` column headings, labelled Quick Links navigation, `address` element, decorative mark hidden with `aria-hidden`, white focus outlines on the navy background, and passing contrast (`#d7e2ec` 8.85:1, `#b9c8d6` 6.81:1, white 11.64:1).

---

## 8. Testing Strategy

Planned checks:

1. Responsive layout at `360px`, `1280px`, and intermediate widths.
2. Desktop and mobile navigation, including keyboard use.
3. Form validation for empty, invalid, and valid inputs.
4. Past-date rejection.
5. Success confirmation behavior.
6. `yarn lint`, `yarn typecheck`, and `yarn build`.

**Status:** Setup checks, navbar checks, section viewport checks, Contact/form checks, final integration checks, and Task 3.1 QA pass against the production build. Browser tests covered empty submission, invalid email, invalid phone, missing service, past date, message over 500 characters, valid submission, form reset, live-region success message, and keyboard navigation. Final integration verified one Navbar, one Hero, one Services, one Contact, and one Footer. All `#home`, `#services`, and `#contact` links (navbar, hero CTA, and footer) scroll correctly, and each section heading lands clear of the sticky navbar. No network requests, storage writes, or console errors occurred during submission.

---

## 9. Footer Implementation

The Footer is a server component mounted in the root layout after the page content.

- Uses a dark navy background (`--color-primary`), white and light blue text, a teal top border, and teal accent rules.
- Shows the clinic identity and medical mark, a short clinic description, Quick Links (`#home`, `#services`, `#contact`), and the shared fictional contact details.
- Reads the copyright year inside a `"use cache"` function with `cacheLife("max")`, as required by Cache Components for current-time values.
- Uses a single-column layout on mobile, two columns at `768px` with the identity above, and three columns at `1024px` and wider.
- Bottom bar shows the current year, copyright, and a demonstration disclaimer.

---

## 10. Known Limitations

- The Services cards are informational and intentionally non-interactive.
- Appointment requests are demonstration-only and will not be transmitted or stored.
- The preferred date field uses the browser's native date control, so its displayed format follows the browser locale while the value stays `YYYY-MM-DD`.
- Navbar, Hero, Services, Contact, and final page screenshots exist in `screenshots/`.

---

## 11. Quality Assurance — Task 3.1

**Date:** 11 December 2026  
**Build tested:** production build served with `yarn start`  
**Browser:** Chromium via Playwright (headless)  
**Result:** Passed. No source-code defects found; no functional changes were required.

### 11.1 Areas tested

- Navbar desktop and mobile, including hamburger, Escape, focus restoration, and link behavior.
- Hero content, image, alt text, and both CTAs.
- Services section, card count, titles, and descriptions.
- Contact information and opening hours.
- Appointment form: all validation rules, error association, focus management, success state, reset, and data handling.
- Footer identity, quick links, contact block, copyright year, and disclosure.
- All anchors at three viewports.
- Responsive layout at `360x800`, `768x1024`, and `1280x900`.
- Accessibility structure, keyboard operation, focus indicators, ARIA, contrast, and reduced motion.
- Static checks, production build, console, network, assets, hydration, and privacy.

### 11.2 Functional results

- Desktop navbar shows Home, Services, Contact, and Book an Appointment; every link resolves.
- Mobile menu: closed nav is `display: none` and not focusable; opening sets `aria-expanded="true"` and updates the button label; Escape closes the menu and restores focus to the toggle; opening with Enter works; choosing a menu link or the menu CTA closes the menu and scrolls correctly.
- Hero: correct `h1`, description, both CTA targets, meaningful image alt text, and a loaded image.
- Services: exactly three cards with the approved titles and descriptions.
- Contact and Footer show identical fictional phone, email, address, and opening hours from `src/lib/clinic.ts`.
- Form validation:
  - Empty submit: five field errors, `aria-invalid` set, `aria-describedby` targets all exist, focus moves to Full Name.
  - Name: whitespace-only and 1-character values rejected; padded valid names accepted.
  - Email: invalid formats rejected; valid format accepted.
  - Phone: `081234567890`, `+62 812 3456 7890`, and `62 812-3456-7890` accepted; alphabetic and non-Indonesian values rejected.
  - Service: a programmatically injected non-whitelisted value is rejected.
  - Date: yesterday rejected, today accepted, future accepted.
  - Message: 500 characters accepted, 501 rejected; counter shows `500/500` and `501/500`.
  - Valid submit: exact demonstration confirmation shown in `role="status"` / `aria-live="polite"`, all fields reset, success hides on the next edit.
- Footer links, year, and disclaimer render correctly.

### 11.3 Responsive results

| Viewport | Horizontal overflow | Off-screen elements | Layout                                                                             |
| -------- | ------------------- | ------------------- | ---------------------------------------------------------------------------------- |
| 360x800  | None                | None                | Single-column; hamburger usable; form and footer fit                               |
| 768x1024 | None                | None                | Desktop navbar fits; Services and Footer use multi-column grids                    |
| 1280x900 | None                | None                | Three service cards at equal 357px widths; two-column Contact; three-column Footer |

Anchor targets land at `84–96px`, clear of the sticky header (69–81px tall) at every viewport. No clipped text was found; the only element flagged by the clipping scan was the visually hidden `sr-only` footer heading.

### 11.4 Accessibility results

- Heading order: one `h1`, then `h2`/`h3` in order, including the footer's hidden `h2`.
- Every input has a visible associated label; required fields use `required` and a visible marker.
- Tab order follows DOM order: navbar, hero CTAs, six form controls, submit, footer links. No hidden element is reachable.
- Focus indicators: 3px outline on links, buttons, and inputs; white outline on the dark footer; all matched `:focus-visible` during keyboard testing.
- ARIA: section headings linked with `aria-labelledby`, mobile menu `aria-expanded`/`aria-controls`, errors linked with `aria-describedby`, invalid fields with `aria-invalid`, success in a polite status region.
- Contrast scan of 65 text elements found zero failures (minimum 5.11:1). Error text measures 6.54:1 on white and 5.96:1 on the error-tinted input.
- Reduced motion emulation: `scroll-behavior` changes to `auto` and transitions become `0.01ms`.

### 11.5 Technical verification

- `yarn lint`: pass.
- `yarn typecheck`: pass.
- `yarn build`: pass with no warnings; `/` remains statically prerendered.
- Console on clean loads: 0 errors, 0 hydration warnings, and 0 React warnings.
- Network: only the page, Next.js static assets, the Inter font, and one Hero image request; all return `200`.
- Assets: the Hero image loads with its alt text; no broken images.
- Anchors: 11 same-page links, all targets exist.

### 11.6 Hero image preload warning investigation

Chrome sometimes logs: `The resource .../_next/image?...&w=384... was preloaded using link preload but not used`. This was reproduced only after resizing an existing page from desktop to mobile and reloading: the preload requests the mobile candidate while the image keeps the previously selected desktop candidate, producing one extra request and the warning.

On clean loads at `360px` and `1280px`, exactly one image candidate is requested and used (`w=384` and `w=640` respectively), with no warning. The markup contains a responsive `imagesrcset`/`imagesizes` preload, so the warning reflects browser candidate caching across an unusual resize-and-reload sequence, not a broken or incorrect preload. No code change was made: removing `priority` would silence the warning at the cost of the Hero LCP preload.

### 11.7 Security and privacy results

- No `fetch`, XHR, Axios, or external API usage in `src/`.
- No database, storage, environment files, API routes, or backend dependencies.
- No console logging in application code.
- No credentials, secrets, or private keys in the project outside the sample Git hook.
- Submit monitoring: 0 network requests, 0 storage writes, 0 console logs, and no persistence after reload.

### 11.8 Issues and fixes

No functional, responsive, accessibility, security, or build defects were found. No application source files were changed during QA. The only changes are documentation updates in `README.md` and this section.

### 11.9 Remaining limitations

- Appointment requests remain demonstration-only; no data is transmitted or stored.
- Services cards are informational and not interactive.
- The native date input displays the browser locale format while the stored value stays `YYYY-MM-DD`.
- Chrome can log the preload warning described in 11.6 after resizing across breakpoints; it has no functional impact.
