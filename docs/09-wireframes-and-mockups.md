# Wireframes and Mockups
## RailsDevs Migration to React

### 1. Overview

This document provides wireframes and mockups for the key screens of the RailsDevs React frontend. These designs are based on the personas and use cases defined in `docs/04-personas-and-use-cases.md` and the design system in `docs/07-design-system.md`.

### 2. Sarah - The Experienced Rails Developer

#### Developer Profile Page (View Mode)

```mermaid
graph TD
    A[Header] --> B(Profile Header);
    B --> C{Profile Content};
    C --> D[Sidebar];
    C --> E[Main Content];

    subgraph Header
        direction LR
        H1(Logo) -- "RailsDevs" --> H2(Nav Links);
        H2 -- "Developers, Businesses, About, Pricing" --> H3(User Menu);
    end

    subgraph Profile Header
        direction TB
        PH1(Cover Image) --> PH2(Avatar);
        PH2 --> PH3(Name and Title);
        PH3 -- "Sarah Johnson - Senior Rails Developer" --> PH4(Actions);
        PH4 -- "Share, Edit Profile" --> PH5(Contact Info);
    end

    subgraph Main Content
        direction TB
        MC1(About Section) --> MC2(Experience);
        MC2 --> MC3(Projects);
        MC3 --> MC4(Skills);
    end

    subgraph Sidebar
        direction TB
        S1(Availability) --> S2(Location);
        S2 --> S3(Rate);
        S3 --> S4(Social Links);
    end
```

### 3. Marcus - The Junior Developer

#### Developer Profile Page (Edit Mode)

```mermaid
graph TD
    A[Header] --> B(Profile Form);
    B --> C{Form Sections};
    C --> D[Basic Info];
    C --> E[Work Experience];
    C --> F[Skills];
    C --> G[Preferences];
    B --> H(Save Button);

    subgraph Header
        direction LR
        H1(Logo) -- "RailsDevs" --> H2(Nav Links);
        H2 -- "Developers, Businesses, About, Pricing" --> H3(User Menu);
    end

    subgraph Basic Info
        direction TB
        BI1(Avatar Upload) --> BI2(Cover Image Upload);
        BI2 --> BI3(Name Input);
        BI3 --> BI4(Title Input);
        BI4 --> BI5(Bio Textarea);
    end

    subgraph Work Experience
        direction TB
        WE1(Add Experience Button) --> WE2(Experience List);
        WE2 -- "Company, Title, Dates" --> WE3(Edit/Delete Buttons);
    end

    subgraph Skills
        direction TB
        S1(Add Skill Button) --> S2(Skill List);
        S2 -- "Skill Name, Endorsements" --> S3(Edit/Delete Buttons);
    end

    subgraph Preferences
        direction TB
        P1(Availability Status) --> P2(Role Type);
        P2 --> P3(Salary Range);
    end
```

### 4. Jennifer - The Startup CTO

#### Developer Search Page

```mermaid
graph TD
    A[Header] --> B(Search Filters);
    B --> C{Search Results};
    C --> D(Developer Card);
    C --> E(Developer Card);
    C --> F(Developer Card);
    C --> G(Pagination);

    subgraph Header
        direction LR
        H1(Logo) -- "RailsDevs" --> H2(Nav Links);
        H2 -- "Developers, Businesses, About, Pricing" --> H3(User Menu);
    end

    subgraph Search Filters
        direction TB
        SF1(Keyword Search) --> SF2(Location Filter);
        SF2 --> SF3(Skills Filter);
        SF3 --> SF4(Role Type Filter);
        SF4 --> SF5(Availability Filter);
    end

    subgraph Developer Card
        direction TB
        DC1(Avatar) --> DC2(Name and Title);
        DC2 --> DC3(Skills);
        DC3 --> DC4(Location);
        DC4 --> DC5(View Profile Button);
    end
```

### 5. David - The Enterprise Hiring Manager

#### Conversation Page

```mermaid
graph TD
    A[Header] --> B(Conversation List);
    B --> C{Conversation View};
    C --> D(Message Thread);
    C --> E(Message Input);

    subgraph Header
        direction LR
        H1(Logo) -- "RailsDevs" --> H2(Nav Links);
        H2 -- "Developers, Businesses, About, pricing" --> H3(User Menu);
    end

    subgraph Conversation List
        direction TB
        CL1(Conversation Item) -- "Avatar, Name, Last Message" --> CL2(Conversation Item);
        CL2 --> CL3(Conversation Item);
    end

    subgraph Message Thread
        direction TB
        MT1(Message Bubble) -- "Sender, Timestamp, Message" --> MT2(Message Bubble);
        MT2 --> MT3(Message Bubble);
    end

    subgraph Message Input
        direction TB
        MI1(Textarea) --> MI2(Send Button);
    end