# 03: Data Models

## Introduction

This document outlines the data models for the talent marketplace application, detailing their relationships, validations, and key business logic. These models are the Ruby on Rails `ActiveRecord` representations of the PostgreSQL database tables.

This documentation is essential for the backend team to accurately reimplement the application's business logic in Java Spring Boot.

## Core Models

The following are the central models that drive the application's functionality.

### `User`

The `User` model is the cornerstone of authentication and authorization. It is managed by the Devise gem and has a one-to-one relationship with either a `Developer` or a `Business` profile.

**File:** [`app/models/user.rb`](original/app/models/user.rb)

**Key Relationships:**

- `has_one :developer`
- `has_one :business`
- `has_many :notifications`
- `has_many :conversations` (through either developer or business)
- `has_many :hiring_agreement_signatures`

**Key Business Logic:**

- **Authentication:** Handles user registration, login, password recovery, and confirmation using Devise.
- **Roles:** A user can be an `admin`, a `developer`, or a `business`.
- **Permissions:** The `permissions` method, via `Businesses::Permission`, determines a user's capabilities based on their subscription status.
- **Hiring Agreement:** The `needs_to_sign_hiring_agreement?` method checks if a user must sign the latest hiring agreement.

### `Developer`

The `Developer` model represents a developer's profile on the platform. It contains all the information that businesses use to find and evaluate talent.

**File:** [`app/models/developer.rb`](original/app/models/developer.rb)

**Key Relationships:**

- `belongs_to :user`
- `has_one :location`
- `has_one :role_level`
- `has_one :role_type`
- `has_many :specialty_tags` and `has_many :specialties`
- `has_many :conversations`

**Key Business Logic:**

- **Search Status:** The `search_status` enum (`actively_looking`, `open`, `not_interested`, `invisible`) controls the developer's visibility in search results.
- **Profile Completeness:** The `missing_fields?` method checks for an incomplete profile to prompt the developer to add more information.
- **Search:** The model uses `pg_search` to provide full-text search capabilities on the `bio` and `hero` fields, as well as associated specialties.
- **Filtering:** Numerous scopes are defined for filtering developers by role types, levels, location, and specialties.
- **Featuring:** The `feature!` method allows an admin to feature a developer, making their profile more prominent.

### `Business`

The `Business` model represents a company or individual looking to hire developers.

**File:** [`app/models/business.rb`](original/app/models/business.rb)

**Key Relationships:**

- `belongs_to :user`
- `has_many :conversations`

**Key Business Logic:**

- **Notifications:** The `developer_notifications` enum allows businesses to configure the frequency of new developer notifications.
- **Visibility:** The `invisible` flag allows a business to hide its profile from the platform.

### `Conversation`

The `Conversation` model represents a messaging thread between a `Developer` and a `Business`.

**File:** [`app/models/conversation.rb`](original/app/models/conversation.rb)

**Key Relationships:**

- `belongs_to :developer`
- `belongs_to :business`
- `has_many :messages`

**Key Business Logic:**

- **Blocking:** Conversations can be blocked by either the developer or the business.
- **Uniqueness:** A validation ensures that there can only be one conversation between a specific developer and business.
- **Unread Messages:** The model tracks which user has unread messages in the conversation.
- **Hiring Fee Eligibility:** The `hiring_fee_eligible?` method determines if a conversation is old enough and has a developer reply to be eligible for a hiring fee.

## Supporting Models

The application includes many other models that support the core functionality. Here is a summary of some of the most important ones:

- **`Message`**: An individual message within a `Conversation`.
- **`Location`**: A developer's geographical location, used for search and time zone calculations.
- **`RoleLevel` / `RoleType`**: Defines the developer's experience level and desired employment type.
- **`Specialty` / `SpecialtyTag`**: Manages the technical skills of a developer.
- **`HiringAgreements::Term` / `HiringAgreements::Signature`**: Manages hiring agreement versions and user signatures.
- **`Notification`**: A generic model for in-app notifications.
- **`Pay::Customer` / `Pay::Subscription` / `Pay::Charge`**: Models from the `pay` gem that handle Stripe integration for payments.

This documentation provides a solid foundation for understanding the application's data models. The next step will be to analyze the API endpoints to see how this data is exposed and manipulated.