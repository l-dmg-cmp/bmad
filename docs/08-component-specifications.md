# Component Specifications
## RailsDevs Migration to React

### 1. Overview

This document provides detailed specifications for the base UI components of the RailsDevs React frontend. These components will be built using the design system defined in `docs/07-design-system.md`.

### 2. Buttons

Buttons are used for actions and navigation. They have several variants to represent different levels of importance.

#### Primary Button

- **Usage:** For the primary action on a page.
- **Style:** Solid background color (`salmon`), white text (`white`), `rounded` corners, `shadow`.
- **States:**
    - **Hover:** Darker background (`salmon-dark`), `shadow-lg`.
    - **Active:** Even darker background (`salmon-dark`), no shadow.
    - **Disabled:** Lighter background (`navy-mid`), lighter text (`navy-lightest`), no shadow.

#### Secondary Button

- **Usage:** For secondary actions on a page.
- **Style:** Outlined button with a `salmon` border, `salmon` text, `rounded` corners.
- **States:**
    - **Hover:** `salmon-light` background, `salmon` text.
    - **Active:** `salmon-mid` background, `salmon-dark` text.
    - **Disabled:** `navy-mid` border, `navy-mid` text.

#### Tertiary Button

- **Usage:** For less important actions, such as "Cancel" or "Clear".
- **Style:** No border, `navy-mid` text.
- **States:**
    - **Hover:** `navy-lightest` background.
    - **Active:** `navy-lightest` background, `navy` text.
    - **Disabled:** `navy-lightest` text.

### 3. Forms

Forms are used for user input. They should be clean, accessible, and easy to use.

#### Text Input

- **Style:** `rounded` corners, `navy-mid` border, `white` background.
- **States:**
    - **Focus:** `salmon` border, `shadow-sm`.
    - **Error:** `red` border, `red` text for error message.
    - **Disabled:** `navy-lightest` background, `navy-mid` text.
- **Label:** `sm` size, `navy-mid` color, placed above the input.
- **Helper Text:** `xs` size, `navy-mid` color, placed below the input.

#### Select Input

- **Style:** Similar to text input, with a chevron icon on the right.
- **Options:** Displayed in a dropdown with a `shadow-lg`.

#### Checkbox and Radio Button

- **Style:** `rounded-sm` checkbox, `rounded-full` radio button.
- **States:**
    - **Selected:** `salmon` background with a white checkmark/dot.
    - **Focus:** `salmon` outline.

### 4. Cards

Cards are used to display content in a structured way.

- **Style:** `rounded-lg` corners, `white` background, `shadow`.
- **Header:** Optional header with a title (`xl` size, `navy` color) and actions.
- **Body:** Main content area.
- **Footer:** Optional footer with secondary actions or information.

### 5. Modals

Modals are used to display content or actions that require user focus.

- **Style:** `rounded-lg` corners, `white` background, `shadow-lg`.
- **Overlay:** A dark, semi-transparent overlay to cover the rest of the page.
- **Header:** Title (`2xl` size, `navy` color) and a close button.
- **Body:** Main content area.
- **Footer:** Actions, typically a primary and a secondary button.