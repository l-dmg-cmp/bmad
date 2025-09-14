# Design System Specification
## RailsDevs Migration to React

### 1. Overview

This document defines the design system for the new RailsDevs React frontend. The design is inspired by Apple's clean, modern, and accessible aesthetic, ensuring a consistent and intuitive user experience across the platform.

### 2. Color Palette

The color palette is based on a primary neutral color (navy) and several accent colors for different states and actions.

| Color Name | Hex Code | Usage |
|---|---|---|
| **Primary** | | |
| Navy | `#141B2F` | Main text, backgrounds, primary UI elements |
| Navy Mid | `#898D97` | Secondary text, borders, disabled elements |
| Navy Lightest | `#E7E8EA` | Backgrounds, dividers |
| **Accent** | | |
| Salmon | `#FC6250` | Primary buttons, links, highlights |
| Salmon Dark | `#E71A04` | Hover/active state for Salmon |
| Salmon Mid | `#FEB1A7` | Subtle highlights, secondary actions |
| Salmon Light | `#FFE7E5` | Backgrounds for highlighted sections |
| Teal | `#1E9188` | Informational messages, success states |
| Teal Dark | `#18766F` | Hover/active state for Teal |
| Green | `#80CB7B` | Success notifications, positive feedback |
| Green Dark | `#3B6039` | Hover/active state for Green |
| **Utility** | | |
| White | `#FFFFFF` | Text on dark backgrounds, backgrounds |
| Transparent | `transparent` | Transparent backgrounds |

### 3. Typography

The typography is designed for readability and clarity, with a clean and modern feel.

| Font Family | Usage | Weight |
|---|---|---|
| **SF Pro Display** | Headings | Bold, Medium |
| **SF Pro Text** | Body text, UI elements | Regular, Medium |
| **SF Mono** | Code blocks, monospace text | Regular |

| Font Size | Usage |
|---|---|
| `54px` (`5xl`) | Page titles, hero headings |
| `36px` (`4xl`) | Section headings |
| `30px` (`3xl`) | Subsection headings |
| `24px` (`2xl`) | Large text, card titles |
| `20px` (`xl`) | Regular text, input fields |
| `16px` (`base`) | Body text, paragraphs |
| `14px` (`sm`) | Small text, captions, labels |
| `12px` (`xs`) | Extra small text, legal |

### 4. Iconography

We will use a consistent set of icons to represent actions and information. The [Heroicons](https://heroicons.com/) library will be used for its clean and modern style, which aligns with the Apple aesthetic.

### 5. Spacing and Layout

A consistent spacing scale based on a 4px grid will be used to ensure visual harmony and rhythm.

| Spacing | Value |
|---|---|
| `space-1` | `4px` |
| `space-2` | `8px` |
| `space-3` | `12px` |
| `space-4` | `16px` |
| `space-5` | `20px` |
| `space-6` | `24px` |
| `space-8` | `32px` |
| `space-10` | `40px` |
| `space-12` | `48px` |
| `space-16` | `64px` |

### 6. Border Radius

Border radius will be used to create a soft and friendly feel.

| Radius | Value | Usage |
|---|---|---|
| `rounded-sm` | `4px` | Small elements, tags |
| `rounded` | `8px` | Buttons, input fields, cards |
| `rounded-lg` | `16px` | Modals, larger containers |
| `rounded-full` | `9999px` | Avatars, pills |

### 7. Shadows

Subtle shadows will be used to create depth and hierarchy.

| Shadow | Value | Usage |
|---|---|---|
| `shadow-sm` | `0 1px 2px 0 rgba(0, 0, 0, 0.05)` | Subtle depth for small elements |
| `shadow` | `0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)` | Standard shadow for cards and buttons |
| `shadow-lg` | `0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)` | Elevated elements, modals |