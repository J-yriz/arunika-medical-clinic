# Final Layout Specification
## Arunika Medical Clinic

**Assessment:** WEB-051  
**Version:** 1.1  
**Status:** Approved

## 1. Design Direction

Modern Healthcare — Clean & Professional.

The website must provide a clean, trustworthy, accessible, and responsive experience.

## 2. Design System

### Color Palette
- Primary: #163A5F (Navy Blue)
- Secondary: #4FAFA3 (Soft Teal)
- Background: #F5F8FA
- Text: #253247
- White: #FFFFFF

### Typography
- Font: Inter
- Headings: 600–700
- Body: 400
- Buttons: 600

### Visual Theme
Light theme with white backgrounds, navy typography, and teal accents.

## 3. Desktop Layout — 1280px

### Header
- Brand logo on the left.
- Horizontal navigation on the right.
- Book Appointment CTA.
- Approximate height: 80px.

### Hero Section
- Split layout with two columns.
- Left: headline, description, and CTA buttons.
- Right: healthcare-related image.
- Headline: Your Health, Our Priority.
- Approximate heading size: 48px.

### Services Section
- Three service cards in one row.
- General Consultation.
- Health Check-up.
- Family Healthcare.
- Each card includes an icon, title, and description.

### Contact & Appointment
- Two-column layout.
- Left: fictional contact information.
- Right: appointment request form.

### Footer
- Clinic identity and tagline.
- Quick navigation.
- Contact information.
- Copyright.

## 4. Mobile Layout — 360px

### Header
- Brand logo on the left.
- Hamburger menu on the right.
- Approximate height: 68px.

### Hero
- Single-column layout.
- Text and CTA buttons before the image.
- Heading size: 34px.

### Services
- Three cards stacked vertically.
- Full-width cards.

### Contact & Appointment
- Single-column layout.
- Contact information before the form.
- Inputs use full available width.

### Footer
- Vertical layout.

## 5. Responsive Rules

- Main breakpoint: 768px.
- Desktop container max-width: 1120px.
- Mobile horizontal padding: 20px.
- Desktop section spacing: 80px.
- Mobile section spacing: 56px.
- Use CSS Grid and Flexbox.
- Avoid fixed-width layouts.
- Prevent horizontal overflow.

## 6. Accessibility

- Semantic HTML5.
- Logical heading hierarchy.
- Accessible navigation.
- Keyboard-operable controls.
- Visible focus indicators.
- Accessible form labels.
- Meaningful image alt text.
- Sufficient color contrast.

## 7. Required Viewports

- Mobile: 360px.
- Desktop: 1280px.
- Additional intermediate widths for responsive checks.

## 8. Design Constraints

- Exactly three primary website sections.
- Maintain the approved light theme.
- Maintain the approved split hero layout.
- Maintain three service cards.
- Do not introduce additional primary sections.
- Do not change the approved business identity.
