# Accessibility Guidelines
## RailsDevs Migration to React

### 1. Overview

This document outlines the accessibility guidelines and implementation specifications for the RailsDevs React frontend. Our goal is to comply with the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA.

### 2. Semantic HTML

- Use HTML elements for their intended purpose. For example, use `<nav>` for navigation, `<main>` for the main content, and `<button>` for buttons.
- Use heading elements (`<h1>`, `<h2>`, etc.) to create a logical document structure.

### 3. Keyboard Navigation

- All interactive elements must be focusable and operable with a keyboard.
- The focus order must be logical and intuitive.
- The currently focused element must have a visible focus indicator.

### 4. ARIA Attributes

- Use ARIA (Accessible Rich Internet Applications) attributes to provide additional information to assistive technologies.
- For example, use `aria-label` to provide an accessible name for an icon-only button.
- Use `aria-hidden` to hide decorative elements from screen readers.

### 5. Images

- All `<img>` elements must have an `alt` attribute.
- For decorative images, the `alt` attribute should be empty (`alt=""`).
- For informative images, the `alt` attribute should provide a concise description of the image.

### 6. Forms

- All form controls must have a corresponding `<label>` element.
- Use the `for` attribute on the `<label>` to associate it with the form control.
- Provide clear and concise error messages when form validation fails.

### 7. Color Contrast

- The color contrast between text and its background must meet the WCAG 2.1 AA guidelines (4.5:1 for normal text, 3:1 for large text).
- Use a color contrast checker to ensure that the color palette is accessible.

### 8. Testing

- We will use a combination of automated and manual testing to ensure accessibility.
- **Automated Testing:** Use tools like Axe and Lighthouse to catch common accessibility issues.
- **Manual Testing:** Perform keyboard-only testing and screen reader testing to ensure a good user experience for people with disabilities.