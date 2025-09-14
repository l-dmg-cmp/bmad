# System Architecture and Design

## 1. Application Overview

### 1.1. Introduction

This document provides a comprehensive overview of a talent marketplace application, a Ruby on Rails platform designed to connect skilled developers with businesses seeking technical talent. The platform facilitates the entire hiring process, from discovery and communication to payment and contract management.

The primary goal of this documentation is to serve as a detailed reference for the planned migration to a new technology stack: a Java Spring Boot backend and a React frontend with Tailwind CSS for styling, while maintaining the existing PostgreSQL database.

### 1.2. Core Purpose

The application's core purpose is to create a seamless and efficient marketplace for technical talent. It aims to solve the challenges of sourcing, vetting, and hiring developers by providing a centralized platform with the following key value propositions:

- **For Developers:** A place to showcase their skills, experience, and availability to a curated list of businesses.
- **For Businesses:** A streamlined way to find, hire, and manage freelance or full-time developers.

### 1.3. High-Level Architecture

The application is a monolithic Ruby on Rails application. Here's a breakdown of its key architectural components:

- **Backend:** Ruby on Rails 7
- **Frontend:** Hotwire (Turbo and Stimulus), ViewComponent for reusable UI components, and Tailwind CSS for styling.
- **Database:** PostgreSQL
- **Background Jobs:** Sidekiq for asynchronous tasks like sending emails and notifications.
- **Payments:** Stripe integration for handling payments between businesses and developers.
- **Authentication:** Devise for user authentication and session management.

## 2. New Solution Architecture

### 2.1. Proposed Architecture Diagram

Here is a diagram illustrating the proposed architecture for the new system:

```mermaid
graph TD
    subgraph "User Interface"
        A[React Frontend]
    end

    subgraph "Backend Services"
        C[Java Spring Boot API]
        D[Spring Security - JWT]
    end

    subgraph "Database"
        F[PostgreSQL]
    end

    subgraph "External Services"
        G[Stripe Payments]
        H[Email Service]
    end

    A -- "HTTPS (REST API)" --> C
    C -- "Authentication" --> D
    C -- "JDBC" --> F
    C -- "API Call" --> G
    C -- "API Call" --> H
```

## 3. Database Schema

### 3.1. Introduction

This document provides a detailed and accurate description of the PostgreSQL database schema, derived directly from the `schema.rb` file of the original Ruby on Rails application.

### 3.2. Complete ER Diagram

```mermaid
erDiagram
    users {
        bigint id PK
        string email
        string encrypted_password
        boolean admin
        boolean suspended
        string referral_code
    }

    developers {
        bigint id PK
        bigint user_id FK
        string name
        string hero
        text bio
        integer search_status
        datetime featured_at
        integer response_rate
    }

    businesses {
        bigint id PK
        bigint user_id FK
        string contact_name
        string company
        text bio
        boolean invisible
    }

    conversations {
        bigint id PK
        bigint developer_id FK
        bigint business_id FK
    }

    messages {
        bigint id PK
        bigint conversation_id FK
        string sender_type
        bigint sender_id
        text body
    }

    locations {
        bigint id PK
        bigint developer_id FK
        string city
        string country
        string time_zone
    }

    specialties {
        bigint id PK
        string name
    }

    specialty_tags {
        bigint specialty_id FK
        bigint developer_id FK
    }

    role_levels {
        bigint id PK
        bigint developer_id FK
        boolean junior
        boolean mid
        boolean senior
    }

    role_types {
        bigint id PK
        bigint developer_id FK
        boolean part_time_contract
        boolean full_time_contract
        boolean full_time_employment
    }

    notifications {
        bigint id PK
        string recipient_type
        bigint recipient_id
        string type
        datetime read_at
    }

    notification_tokens {
        bigint id PK
        bigint user_id FK
        string platform
        string token
    }

    users ||--o{ developers : "has_one"
    users ||--o{ businesses : "has_one"
    users ||--o{ notifications : "recipient"
    users ||--o{ notification_tokens : "has_many"
    developers ||--o{ conversations : "has_many"
    businesses ||--o{ conversations : "has_many"
    conversations ||--o{ messages : "has_many"
    developers ||--o{ locations : "has_one"
    developers ||--o{ specialty_tags : "has_many"
    specialties ||--o{ specialty_tags : "has_many"
    developers ||--o{ role_levels : "has_one"
    developers ||--o{ role_types : "has_one"
```

## 4. API Endpoints

### 4.1. Introduction

This document provides a detailed overview of the API endpoints for the talent marketplace application.

### 4.2. Authentication

All API endpoints require token-based authentication.

### 4.3. API Versioning

The current version is `v1`.

**Base URL:** `/api`

---

### 4.4. Endpoints

#### 4.4.1. Authentication

| Endpoint | Description |
| :--- | :--- |
| `POST /api/auth/register` | User registration. |
| `POST /api/auth/login` | User login. |
| `DELETE /api/auth/logout` | User logout. |

#### 4.4.2. Developers

| Endpoint | Description |
| :--- | :--- |
| `GET /api/developers` | Get all developers with filters. |
| `POST /api/developers` | Create a new developer profile. |
| `GET /api/developers/{id}` | Get a developer by ID. |
| `PUT /api/developers/{id}` | Update a developer profile. |
| `GET /api/developers/search` | Search for developers. |

#### 4.4.3. Businesses

| Endpoint | Description |
| :--- | :--- |
| `POST /api/businesses` | Create a new business profile. |
| `GET /api/businesses/{id}` | Get a business by ID. |
| `PUT /api/businesses/{id}` | Update a business profile. |
| `GET /api/search/businesses` | Search for businesses. |

#### 4.4.4. Messaging

| Endpoint | Description |
| :--- | :--- |
| `GET /api/conversations` | Get user conversations. |
| `POST /api/conversations` | Create a new conversation. |
| `GET /api/conversations/{id}/messages` | Get messages for a conversation. |
| `POST /api/messages` | Create a new message. |

#### 4.4.5. Notifications

| Endpoint | Description |
| :--- | :--- |
| `GET /api/notifications/user/{userId}` | Get user notifications. |
| `PUT /api/notifications/{notificationId}/read`| Mark a notification as read. |
| `GET /api/settings/notifications` | Get notification settings. |
| `PUT /api/settings/notifications` | Update notification settings. |

#### 4.4.6. Admin

| Endpoint | Description |
| :--- | :--- |
| `GET /api/admin/users` | Get all users. |
| `GET /api/admin/conversations` | Get all conversations. |
| `POST /api/admin/users/{id}/impersonate` | Impersonate a user. |
| `POST /api/admin/specialties` | Create a new specialty. |
| `PUT /api/admin/specialties/{id}` | Update a specialty. |
| `DELETE /api/admin/specialties/{id}` | Delete a specialty. |

## 5. Detailed Use Cases

### 5.1. Developer Use Cases

#### 5.1.1. Create Profile

A new developer signs up and creates their profile.

- **Preconditions:**
    - The user has successfully registered via `POST /api/auth/register`.
    - The user
is authenticated and has a valid JWT token.
- **Postconditions:**
    - A new developer profile is created and associated with the user account.
    - The developer is redirected to their new profile page.
- **Acceptance Criteria:**
    - [ ] The user can submit the profile creation form with valid data.
    - [ ] The new developer profile is successfully saved to the database.
    - [ ] The response from `POST /api/developers` is `201 Created`.
- **Alternative Flows:**
    - If the form data is invalid, the API returns a `422 Unprocessable Entity` error with validation messages.

#### 5.1.2. Search for Businesses

A developer searches for businesses to connect with.

- **Preconditions:**
    - The developer is logged in.
- **Postconditions:**
    - A paginated list of businesses matching the search criteria is displayed.
- **Acceptance Criteria:**
    - [ ] The developer can search by business name.
    - [ ] The developer can filter by industry.
    - [ ] The search results are paginated.
    - [ ] The response from `GET /api/search/businesses` is `200 OK`.
- **Alternative Flows:**
    - If no businesses match the search criteria, a "no results" message is displayed.

### 5.2. Business Use Cases

#### 5.2.1. Create Company Profile

A new business signs up and creates its company profile.

- **Preconditions:**
    - The user has successfully registered via `POST /api/auth/register`.
    - The user is authenticated and has a valid JWT token.
- **Postconditions:**
    - A new business profile is created and associated with the user account.
- **Acceptance Criteria:**
    - [ ] The user can submit the profile creation form with valid data.
    - [ ] The new business profile is successfully saved to the database.
    - [ ] The response from `POST /api/businesses` is `201 Created`.
- **Alternative Flows:**
    - If the form data is invalid, the API returns a `422 Unprocessable Entity` error.

#### 5.2.2. Search for Developers

A business searches for developers to hire.

- **Preconditions:**
    - The business user is logged in.
- **Postconditions:**
    - A list of developers matching the search criteria is displayed.
- **Acceptance Criteria:**
    - [ ] The business can search by developer specialties.
    - [ ] The business can filter by role levels and types.
    - [ ] The response from `GET /api/developers` is `200 OK`.
- **Alternative Flows:**
    - If no developers match the criteria, a "no results" message is displayed.

### 5.3. Admin Use Cases

#### 5.3.1. User Management

An admin views and manages all users.

- **Preconditions:**
    - The user is an administrator and is logged in.
- **Postconditions:**
    - A paginated list of all users is displayed.
- **Acceptance Criteria:**
    - [ ] The admin can view a paginated list of all users.
    - [ ] The response from `GET /api/admin/users` is `200 OK`.
- **Alternative Flows:**
    - If there are no users, an empty state is displayed.

#### 5.3.2. Impersonate User

An admin impersonates a user to troubleshoot issues.

- **Preconditions:**
    - The user is an administrator and is logged in.
- **Postconditions:**
    - The admin is logged in as the selected user.
- **Acceptance Criteria:**
    - [ ] The admin can select a user to impersonate.
    - [ ] The response from `POST /api/admin/users/{id}/impersonate` is `200 OK`.
    - [ ] The admin receives a new JWT token for the impersonated user.
- **Alternative Flows:**
    - If the selected user does not exist, a `404 Not Found` error is returned.

## 6. Complete Wireframes

### 6.1. Authentication & Onboarding

#### 6.1.1. Login Page

(Wireframe for login page)

#### 6.1.2. Registration Page

(Wireframe for registration page)

#### 6.1.3. Profile Creation (Onboarding)

(Wireframe for profile creation)

### 6.2. Advanced Business Search

(Wireframe for business search)

### 6.3. Notification System

(Wireframe for notification system)

### 6.4. Admin Dashboard

(Wireframe for admin dashboard)