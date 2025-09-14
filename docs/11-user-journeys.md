# User Journey Visual Maps
## RailsDevs Migration to React

### 1. Overview

This document provides visual maps of the key user journeys on the RailsDevs platform. These maps are based on the use cases defined in `docs/04-personas-and-use-cases.md` and the wireframes in `docs/09-wireframes-and-mockups.md`.

### 2. Use Case 1: Developer Profile Creation and Optimization

**Actor:** Sarah (Experienced Developer)

```mermaid
graph TD
    A(Start) --> B{Logged In?};
    B -- No --> C[Login/Register Page];
    C --> D[Redirect to Profile Creation];
    B -- Yes --> D;
    D --> E[Profile Creation Page];
    E --> F{Fill in Profile Info};
    F --> G[Upload Avatar and Cover Image];
    G --> H[Set Availability and Preferences];
    H --> I{Validate Form};
    I -- Errors --> F;
    I -- Success --> J[Submit Profile];
    J --> K[Profile Page (View Mode)];
    K --> L(End);
```

### 3. Use Case 2: Business Subscription and Developer Search

**Actor:** Jennifer (Startup CTO)

```mermaid
graph TD
    A(Start) --> B{Logged In?};
    B -- No --> C[Login/Register Page];
    C --> D[Redirect to Developer Search];
    B -- Yes --> D;
    D --> E[Developer Search Page];
    E --> F{Has Subscription?};
    F -- No --> G[Pricing Page];
    G --> H[Select Plan];
    H --> I[Stripe Checkout];
    I --> J[Redirect to Developer Search];
    F -- Yes --> J;
    J --> K{Apply Search Filters};
    K --> L[View Search Results];
    L --> M[Click on Developer Profile];
    M --> N[Developer Profile Page];
    N --> O{Contact Developer};
    O --> P[Conversation Page];
    P --> Q(End);
```

### 4. Use Case 3: Conversation and Message Handling

**Actors:** Sarah (Developer), Jennifer (Business)

```mermaid
graph TD
    A(Start) --> B{New Message Notification};
    B --> C[Login];
    C --> D[Conversations Page];
    D --> E[Select Conversation];
    E --> F[View Message Thread];
    F --> G{Write and Send Reply};
    G --> H[Message Sent];
    H --> I{Receive Reply Notification};
    I --> F;
    F --> J{Block User};
    J --> K[Conversation Blocked];
    K --> L(End);
```

### 5. Use Case 4: Hiring Process and Celebration Package

**Actors:** Sarah (Developer), Jennifer (Business)

```mermaid
graph TD
    subgraph Jennifer's Journey
        A(Start) --> B[Request Hiring Invoice Page];
        B --> C{Fill in Hiring Details};
        C --> D[Submit Request];
        D --> E[Admin Notified];
        E --> F(End);
    end

    subgraph Sarah's Journey
        G(Start) --> H[Request Celebration Package Page];
        H --> I{Fill in Hiring Details};
        I --> J[Submit Request];
        J --> K[Admin Notified];
        K --> L(End);
    end