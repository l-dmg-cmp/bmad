# Responsive Design Specifications
## RailsDevs Migration to React

### 1. Overview

This document outlines the responsive design strategy for the RailsDevs React frontend. The goal is to provide an optimal viewing and interaction experience across a wide range of devices.

### 2. Breakpoints

We will use a standard set of breakpoints to target different screen sizes.

| Breakpoint | Screen Width | Description |
|---|---|---|
| `sm` | `640px` | Small screens, mobile phones (portrait) |
| `md` | `768px` | Medium screens, tablets (portrait) |
| `lg` | `1024px` | Large screens, tablets (landscape), small laptops |
| `xl` | `1280px` | Extra large screens, laptops, desktops |
| `2xl` | `1536px` | Extra extra large screens, large desktops |

### 3. Layout Patterns

We will use a combination of fluid and adaptive layout patterns to create a responsive design.

#### a. Fluid Grids

The main content area will use a fluid grid system that stretches to fill the available space. We will use a 12-column grid for maximum flexibility.

#### b. Adaptive Components

Some components will adapt their layout at different breakpoints. For example, a horizontal list of items on a desktop might become a vertical list on a mobile device.

### 4. Navigation

- **Desktop:** The main navigation will be a horizontal bar at the top of the page.
- **Mobile:** The main navigation will be a collapsible "hamburger" menu.

### 5. Responsive Typography

Font sizes will be adjusted at different breakpoints to ensure readability on all devices.

| Font Size | `sm` | `md` | `lg` | `xl` | `2xl` |
|---|---|---|---|---|---|
| `5xl` | `48px` | `54px` | `54px` | `54px` | `54px` |
| `4xl` | `30px` | `36px` | `36px` | `36px` | `36px` |
| `3xl` | `24px` | `30px` | `30px` | `30px` | `30px` |
| `2xl` | `20px` | `24px` | `24px` | `24px` | `24px` |
| `xl` | `18px` | `20px` | `20px` | `20px` | `20px` |
| `base` | `16px` | `16px` | `16px` | `16px` | `16px` |
| `sm` | `14px` | `14px` | `14px` | `14px` | `14px` |
| `xs` | `12px` | `12px` | `12px` | `12px` | `12px` |

### 6. Responsive Images

Images will be optimized for different screen sizes and resolutions to ensure fast loading times. We will use the `<picture>` element or `srcset` attribute to serve different image sizes based on the device.