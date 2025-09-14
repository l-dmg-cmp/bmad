# Component States
## RailsDevs Migration to React

### 1. Overview

This document defines the loading, error, and empty states for the components in the RailsDevs React frontend. These states are crucial for providing a good user experience and communicating the application's status to the user.

### 2. Loading States

Loading states are used to indicate that data is being fetched from the server.

#### a. Skeletons

- **Usage:** For initial page loads and when loading large sections of content.
- **Style:** A simplified, grayed-out version of the UI that mimics the structure of the content being loaded.

#### b. Spinners

- **Usage:** For smaller components or when an action is being performed (e.g., submitting a form).
- **Style:** A small, animated spinner, typically placed inside a button or next to the content being loaded.

### 3. Error States

Error states are used to inform the user that something has gone wrong.

#### a. Inline Errors

- **Usage:** For form validation errors or errors related to a specific component.
- **Style:** A red border around the component, with a red error message displayed below it.

#### b. Full-Page Errors

- **Usage:** For critical errors that prevent the entire page from loading (e.g., a network error).
- **Style:** A full-page message with a clear error title, a user-friendly description of the problem, and a call to action (e.g., "Try again" or "Go to homepage").

### 4. Empty States

Empty states are used when there is no data to display.

#### a. Primary Empty States

- **Usage:** When a primary content area is empty (e.g., no search results, no conversations).
- **Style:** A message with a clear title, a user-friendly description, an optional illustration, and a call to action to encourage the user to take the next step (e.g., "Start a new conversation").

#### b. Secondary Empty States

- **Usage:** When a secondary content area is empty (e.g., no projects on a developer's profile).
- **Style:** A simple message, such as "No projects to display."