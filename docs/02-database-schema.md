# 02: Database Schema

## Introduction

This document provides a detailed description of the PostgreSQL database schema for the talent marketplace application. The schema is extracted from the `schema.rb` file of the Ruby on Rails application and serves as the definitive reference for the data structure.

Understanding the database schema is critical for the successful migration of the backend to Java Spring Boot. This documentation will ensure that the new backend interacts with the existing PostgreSQL database correctly, maintaining data integrity and application functionality.

## Schema Visualization

Below is a Mermaid diagram that illustrates the relationships between the core tables in the database.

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
    }

    businesses {
        bigint id PK
        bigint user_id FK
        string contact_name
        string company
        text bio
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

    hiring_agreements_terms {
        bigint id PK
        text body
        boolean active
    }

    hiring_agreements_signatures {
        bigint id PK
        bigint user_id FK
        bigint hiring_agreements_term_id FK
    }

    locations {
        bigint id PK
        bigint developer_id FK
        string city
        string country
        decimal latitude
        decimal longitude
    }

    specialties {
        bigint id PK
        string name
    }

    specialty_tags {
        bigint id PK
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

    pay_customers {
        bigint id PK
        string owner_type
        bigint owner_id
        string processor
        string processor_id
    }

    pay_subscriptions {
        bigint id PK
        bigint customer_id FK
        string name
        string status
    }

    pay_charges {
        bigint id PK
        bigint customer_id FK
        bigint subscription_id FK
        integer amount
    }

    users ||--o{ developers : "has_one"
    users ||--o{ businesses : "has_one"
    users ||--o{ hiring_agreements_signatures : "has_many"
    developers ||--o{ conversations : "has_many"
    businesses ||--o{ conversations : "has_many"
    conversations ||--o{ messages : "has_many"
    developers ||--o{ locations : "has_one"
    developers ||--o{ specialty_tags : "has_many"
    specialties ||--o{ specialty_tags : "has_many"
    developers ||--o{ role_levels : "has_one"
    developers ||--o{ role_types : "has_one"
    hiring_agreements_terms ||--o{ hiring_agreements_signatures : "has_many"
    users }|..|{ pay_customers : "owner"
    pay_customers ||--o{ pay_subscriptions : "has_many"
    pay_customers ||--o{ pay_charges : "has_many"
    pay_subscriptions ||--o{ pay_charges : "has_many"

```

## Table Definitions

Here is a detailed breakdown of each table in the database:

### `users`

Stores core user account information. This is the central model for authentication.

| Column | Type | Description |
| :--- | :--- | :--- |
| `id` | `bigint` | Primary key. |
| `email` | `string` | User's email address (unique). |
| `encrypted_password` | `string` | Hashed password for authentication. |
| `admin` | `boolean` | Flag indicating if the user is an administrator. |
| `suspended` | `boolean` | Flag indicating if the user's account is suspended. |
| `referral_code` | `string` | Unique code for the user's referrals. |
| `...` | `...` | Devise-specific columns for authentication, confirmation, etc. |

### `developers`

Stores profile information for developers. Linked to a `user` account.

| Column | Type | Description |
| :--- | :--- | :--- |
| `id` | `bigint` | Primary key. |
| `user_id` | `bigint` | Foreign key to the `users` table. |
| `name` | `string` | Developer's full name. |
| `hero` | `string` | A short, catchy headline for the developer's profile. |
| `bio` | `text` | A detailed biography or summary of the developer's skills and experience. |
| `search_status` | `integer` | Enum indicating the developer's availability (`actively_looking`, `open`, `not_interested`). |
| `...` | `...` | Social links, hourly rates, salary expectations, etc. |

### `businesses`

Stores profile information for businesses. Linked to a `user` account.

| Column | Type | Description |
| :--- | :--- | :--- |
| `id` | `bigint` | Primary key. |
| `user_id` | `bigint` | Foreign key to the `users` table. |
| `contact_name` | `string` | Name of the primary contact person for the business. |
| `company` | `string` | The name of the company. |
| `bio` | `text` | A description of the company. |
| `...` | `...` | Website, contact role, etc. |

### `conversations`

Represents a message thread between a `developer` and a `business`.

| Column | Type | Description |
| :--- | :--- | :--- |
| `id` | `bigint` | Primary key. |
| `developer_id` | `bigint` | Foreign key to the `developers` table. |
| `business_id` | `bigint` | Foreign key to the `businesses` table. |
| `...` | `...` | Timestamps for blocking, unread message indicators, etc. |

### `messages`

Stores individual messages within a `conversation`.

| Column | Type | Description |
| :--- | :--- | :--- |
| `id` | `bigint` | Primary key. |
| `conversation_id` | `bigint` | Foreign key to the `conversations` table. |
| `sender_type` | `string` | Polymorphic association (`User`). |
| `sender_id` | `bigint` | Foreign key to the sending user's ID. |
| `body` | `text` | The plain text content of the message. |
| `body_html` | `text` | The HTML content of the message. |

### `hiring_agreements_terms` and `hiring_agreements_signatures`

Manages the terms and conditions of hiring agreements and their signatures by users.

- **`hiring_agreements_terms`**: Stores the text of different versions of the hiring agreement.
- **`hiring_agreements_signatures`**: Records a user's signature on a specific version of the terms.

### `locations`, `specialties`, `role_levels`, `role_types`

These tables store information that enriches developer profiles and aids in search and filtering.

- **`locations`**: Stores geographical information for developers.
- **`specialties`**: A list of technical specialties (e.g., Ruby, JavaScript, etc.).