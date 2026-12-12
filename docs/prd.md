# Product Requirements Document (PRD)
## Arunika Medical Clinic Website

**Project:** WEB-051 Individual Technical Assessment  
**Document:** Product Requirements Document  
**Version:** 1.0  
**Status:** Approved for Development  
**Platform:** Web  
**Framework:** Next.js  
**Architecture:** Single-Page Website

---

# 1. Product Overview

## 1.1 Product Description

Arunika Medical Clinic is a fictional clinic website developed as a standalone demonstration prototype.

The website introduces the clinic, presents its healthcare services, and allows visitors to submit appointment requests through a validated enquiry form.

The website must provide a responsive, accessible, and user-friendly experience across desktop and mobile devices.

## 1.2 Product Goals

The primary goals are:

1. Provide an online business presence for a fictional medical clinic.
2. Present healthcare services clearly.
3. Provide accessible contact information.
4. Demonstrate an interactive appointment request form.
5. Demonstrate responsive web development using Next.js.

## 1.3 Target Users

- Individuals looking for general healthcare information.
- Families interested in healthcare services.
- Website visitors who want to submit an appointment request.

---

# 2. Technology Requirements

## 2.1 Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Main web framework |
| React | Component-based UI |
| TypeScript | Type safety |
| CSS3 | Styling and responsive design |
| ESLint | Code quality |
| Git | Version control |
| GitHub | Source code repository |

## 2.2 Application Architecture

Use Next.js App Router.

The application will be a single-page website with the primary content rendered through the root route.

Recommended route:

- `/` — Main clinic website.

Navigation must use section anchors rather than separate pages.

Examples:
- `/#home`
- `/#services`
- `/#contact`

No additional routes are required.

---

# 3. Functional Requirements

## FR-01: Website Navigation

The website must provide navigation links for:

- Home
- Services
- Contact
- Book an Appointment

Expected behavior:

- Home navigates to `#home`.
- Services navigates to `#services`.
- Contact navigates to `#contact`.
- Book an Appointment navigates to `#contact`.

Desktop:
- Horizontal navigation.
- Brand identity on the left.
- Navigation links and CTA on the right.

Mobile:
- Hamburger navigation.
- Menu can be opened and closed.
- Menu links navigate to their corresponding sections.
- Menu closes after selecting a navigation link.
- Keyboard interaction must be supported.

## FR-02: Hero Section

The hero section must introduce Arunika Medical Clinic.

Required content:

- Headline: Your Health, Our Priority.
- Description: Professional healthcare services for you and your family.
- Primary CTA: Book an Appointment.
- Secondary CTA: Explore Our Services.
- Healthcare-related image or illustration.

Desktop layout:
- Two-column split layout.
- Text on the left.
- Image on the right.

Mobile layout:
- Single column.
- Text appears before the image.

## FR-03: Services Section

The website must display exactly three service cards.

### Service 1: General Consultation

Description:
General health consultations for individuals seeking basic medical guidance.

### Service 2: Health Check-up

Description:
Routine health examination services to help individuals monitor their general health.

### Service 3: Family Healthcare

Description:
Healthcare consultation services intended for individuals and families.

Each card must contain:

- Service icon or illustration.
- Service name.
- Short description.

Desktop:
- Three cards in one row.

Mobile:
- Cards stacked vertically.

## FR-04: Contact Information

Display the following fictional information:

- Business: Arunika Medical Clinic.
- Location: Semarang, Indonesia.
- Email: hello@arunikamedical.example
- Phone: +62 24 5550 1234

All contact information must be presented as fictional demonstration content.

## FR-05: Appointment Request Form

The form must contain:

| Field | Input Type | Required |
|---|---|---|
| Full Name | Text | Yes |
| Email Address | Email | Yes |
| Phone Number | Tel | Yes |
| Appointment Date | Date | Yes |
| Select Service | Select | Yes |
| Additional Message | Textarea | No |

### Validation Requirements

Full Name:
- Must not be empty.
- Must contain a meaningful name.

Email:
- Must not be empty.
- Must use a valid email format.

Phone:
- Must not be empty.
- Must contain a valid phone number format.
- Support Indonesian phone number formats.

Appointment Date:
- Must not be empty.
- Must not be earlier than the current date.

Select Service:
- Must contain one of the three available services.

Additional Message:
- Optional.
- Must not exceed a reasonable character limit.

### Submission Behavior

When the user submits the form:

1. Validate all required fields.
2. Display field-level error messages for invalid fields.
3. Prevent successful submission if validation fails.
4. Display a success confirmation if all fields are valid.
5. Do not send data to an external service.
6. Do not store actual patient information.

The success state must clearly communicate that this is a demonstration request, not a real medical appointment.

## FR-06: Footer

The footer must contain:

- Clinic name.
- Tagline.
- Navigation links.
- Fictional contact information.
- Copyright information.

The footer is a supporting website element and does not count as an additional primary section.

---

# 4. Non-Functional Requirements

## NFR-01: Responsive Design

The website must support:

- Mobile viewport: 360px.
- Desktop viewport: 1280px.
- Intermediate screen widths.

Main breakpoint:
- 768px.

Requirements:
- No horizontal overflow.
- Responsive images.
- Flexible containers.
- Responsive navigation.
- Readable typography.
- Consistent spacing.

## NFR-02: Accessibility

The website must provide:

- Semantic HTML5.
- Logical heading hierarchy.
- Accessible navigation labels.
- Explicit labels associated with form inputs.
- Visible keyboard focus indicators.
- Keyboard-operable controls.
- Meaningful image alternative text.
- Sufficient color contrast.
- Appropriate form validation feedback.

## NFR-03: Maintainability

The application must:

- Use reusable React components.
- Use TypeScript.
- Maintain a clear folder structure.
- Separate styling from component logic where practical.
- Avoid unnecessary dependencies.
- Follow consistent naming conventions.

## NFR-04: Performance

The website should:

- Use optimized images.
- Avoid unnecessary JavaScript.
- Avoid unnecessary client components.
- Minimize external dependencies.
- Load the primary content efficiently.

## NFR-05: Data Privacy

- Use fictional business content.
- Do not collect actual patient data.
- Do not transmit appointment information.
- Do not integrate external APIs.
- Do not create database records.

---

# 5. Design Requirements

## 5.1 Brand Identity

Business:
Arunika Medical Clinic

Tagline:
Modern Family Healthcare

Design direction:
Modern Healthcare — Clean & Professional.

## 5.2 Color Palette

| Color | Hex |
|---|---|
| Navy Blue | #163A5F |
| Soft Teal | #4FAFA3 |
| Light Background | #F5F8FA |
| Dark Text | #253247 |
| White | #FFFFFF |

## 5.3 Typography

Font:
Inter

Weights:
- Regular: 400
- Semi-bold: 600
- Bold: 700

## 5.4 Desktop Layout

- Header: horizontal navigation.
- Hero: two-column split layout.
- Services: three cards in one row.
- Contact: two-column layout.
- Footer: organized multi-column layout.

## 5.5 Mobile Layout

- Header: hamburger navigation.
- Hero: single-column layout.
- Services: vertically stacked cards.
- Contact: single-column layout.
- Footer: vertically stacked content.

---

# 6. Application Architecture

Recommended directory organization:

src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   │
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   └── Contact.tsx
│   │
│   └── ui/
│       ├── Button.tsx
│       └── ServiceCard.tsx
│
└── lib/
    └── validation.ts

public/
├── images/
└── icons/

docs/
├── business-brief.md
├── sitemap-content-outline.md
├── layout-specification.md
├── prd.md
└── implementation-notes.md

screenshots/

Note:
Adapt the architecture to the existing Next.js project. Do not recreate existing configuration unnecessarily.

---

# 7. Project Constraints

The following are explicitly out of scope:

- Backend implementation.
- Database integration.
- Authentication.
- Real appointment scheduling.
- Medical record management.
- Payment integration.
- External API integration.
- Additional primary website sections.
- Real patient data.

The implementation must remain a standalone demonstration prototype.

---

# 8. Acceptance Criteria

The product is accepted when all of the following conditions are satisfied.

### AC-01: Section Rendering
- [ ] Hero section renders.
- [ ] Services section renders.
- [ ] Contact section renders.
- [ ] Footer renders.

### AC-02: Navigation
- [ ] Desktop navigation works.
- [ ] Mobile navigation opens and closes.
- [ ] Navigation links navigate to correct sections.
- [ ] Appointment CTA navigates to the contact section.

### AC-03: Responsive Design
- [ ] Website works at 360px.
- [ ] Website works at 1280px.
- [ ] No horizontal overflow.
- [ ] Intermediate widths remain usable.

### AC-04: Appointment Form
- [ ] Required fields are validated.
- [ ] Invalid email displays feedback.
- [ ] Invalid phone number displays feedback.
- [ ] Past dates are rejected.
- [ ] Empty service selection is rejected.
- [ ] Valid form displays confirmation.
- [ ] No external data transmission occurs.

### AC-05: Accessibility
- [ ] Semantic headings are used.
- [ ] Form labels are accessible.
- [ ] Keyboard navigation works.
- [ ] Focus indicators are visible.

### AC-06: Code Quality
- [ ] TypeScript checks pass.
- [ ] ESLint passes.
- [ ] Production build succeeds.
- [ ] Project documentation is available.

---

# 9. Testing Strategy

Testing must cover:

1. Responsive layout testing.
2. Navigation testing.
3. Keyboard accessibility testing.
4. Form validation testing.
5. Invalid input testing.
6. Successful form submission testing.
7. Production build verification.

Required viewport testing:
- 360px.
- 1280px.

---

# 10. Deliverables

The final project must provide:

1. GitHub repository containing source code and relevant project files.
2. Implementation notes explaining approach, tools, and key features.
3. PowerPoint presentation (PPT or PPTX).

The repository must be accessible to the evaluation team.

---

**End of PRD**
