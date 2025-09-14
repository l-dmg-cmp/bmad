# Database Schema Documentation
## RailsDevs Migration to Java Spring Boot + React

### Overview

The RailsDevs application uses PostgreSQL as its primary database with a well-structured relational schema. This document provides comprehensive documentation of all tables, relationships, constraints, and indexes for accurate migration to Spring Boot with JPA/Hibernate.

### Database Configuration

- **Database Engine**: PostgreSQL 13+
- **Extensions**: `pg_stat_statements`, `plpgsql`
- **Character Set**: UTF-8
- **Schema Version**: `2024_01_19_080300` (latest migration)

### Core Entity Relationships

```mermaid
erDiagram
    users ||--o| developers : "has_one"
    users ||--o| businesses : "has_one"
    users ||--o{ notifications : "has_many"
    users ||--o{ notification_tokens : "has_many"
    users ||--o{ referrals : "referred_user"
    users ||--o{ referrals : "referring_user"
    
    developers ||--o| locations : "has_one"
    developers ||--o| role_levels : "has_one"
    developers ||--o| role_types : "has_one"
    developers ||--o{ conversations : "has_many"
    developers ||--o{ specialty_tags : "has_many"
    developers ||--o{ celebration_package_requests : "has_many"
    
    businesses ||--o{ conversations : "has_many"
    businesses ||--o{ hiring_invoice_requests : "has_many"
    
    conversations ||--o{ messages : "has_many"
    
    specialties ||--o{ specialty_tags : "has_many"
    specialty_tags }o--|| developers : "belongs_to"
    specialty_tags }o--|| specialties : "belongs_to"
```

## Table Definitions

### Core User Management

#### `users` Table
Primary authentication and user management table using Devise.

```sql
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR DEFAULT '' NOT NULL,
    encrypted_password VARCHAR DEFAULT '' NOT NULL,
    reset_password_token VARCHAR,
    reset_password_sent_at TIMESTAMP,
    remember_created_at TIMESTAMP,
    confirmation_token VARCHAR,
    confirmed_at TIMESTAMP,
    confirmation_sent_at TIMESTAMP,
    unconfirmed_email VARCHAR,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL,
    admin BOOLEAN DEFAULT FALSE NOT NULL,
    authentication_token VARCHAR,
    suspended BOOLEAN DEFAULT FALSE NOT NULL,
    referral_code VARCHAR,
    referrals_count INTEGER DEFAULT 0 NOT NULL
);
```

**Key Constraints:**
- `email` must be unique and present
- `authentication_token` must be unique (for API access)
- `confirmation_token` must be unique
- `reset_password_token` must be unique

**Indexes:**
- `index_users_on_email` (unique)
- `index_users_on_authentication_token` (unique)
- `index_users_on_confirmation_token` (unique)
- `index_users_on_reset_password_token` (unique)

**Business Rules:**
- Email confirmation required for account activation
- Admin flag for administrative access
- Suspension capability for moderation
- Referral system with tracking counter

#### `developers` Table
Developer profile information and preferences.

```sql
CREATE TABLE developers (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR NOT NULL,
    hero VARCHAR NOT NULL,
    bio TEXT NOT NULL,
    website VARCHAR,
    github VARCHAR,
    twitter VARCHAR,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL,
    user_id BIGINT,
    linkedin VARCHAR,
    search_status INTEGER,
    preferred_min_hourly_rate INTEGER,
    preferred_max_hourly_rate INTEGER,
    preferred_min_salary INTEGER,
    preferred_max_salary INTEGER,
    textsearchable_index_col TSVECTOR GENERATED ALWAYS AS (
        to_tsvector('simple'::regconfig, 
        (COALESCE(hero, ''::character varying)::text || ' '::text) || 
        COALESCE(bio, ''::text))
    ) STORED,
    featured_at TIMESTAMP,
    profile_reminder_notifications BOOLEAN DEFAULT TRUE,
    stack_overflow VARCHAR,
    public_profile_key VARCHAR,
    source_contributor BOOLEAN DEFAULT FALSE NOT NULL,
    mastodon VARCHAR,
    response_rate INTEGER DEFAULT 0 NOT NULL,
    product_announcement_notifications BOOLEAN DEFAULT TRUE,
    scheduling_link VARCHAR,
    profile_updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    search_score INTEGER DEFAULT 0 NOT NULL,
    conversations_count INTEGER DEFAULT 0 NOT NULL,
    gitlab VARCHAR
);
```

**Key Constraints:**
- `name`, `hero`, `bio` are required fields
- `user_id` foreign key to users table
- `public_profile_key` must be unique
- `response_rate` must be between 0-100
- `search_status` enum: 1=actively_looking, 2=open, 3=not_interested, 4=invisible

**Indexes:**
- `index_developers_on_user_id`
- `index_developers_on_public_profile_key` (unique)
- `textsearchable_index` (GIN index for full-text search)

**Business Rules:**
- Each user can have only one developer profile
- Profile completeness affects search visibility
- Featured developers appear at top of search results
- Search score calculated based on profile quality and activity

#### `businesses` Table
Business/company profile information.

```sql
CREATE TABLE businesses (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT,
    contact_name VARCHAR NOT NULL,
    company VARCHAR NOT NULL,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL,
    bio TEXT NOT NULL,
    developer_notifications INTEGER DEFAULT 0 NOT NULL,
    website VARCHAR,
    contact_role VARCHAR,
    invisible BOOLEAN DEFAULT FALSE NOT NULL,
    survey_request_notifications BOOLEAN DEFAULT TRUE
);
```

**Key Constraints:**
- `contact_name`, `company`, `bio` are required
- `user_id` foreign key to users table
- `developer_notifications` enum: 0=no, 1=daily, 2=weekly

**Indexes:**
- `index_businesses_on_user_id`

**Business Rules:**
- Each user can have only one business profile
- Required for sending messages to developers
- Subscription required for platform access

### Communication System

#### `conversations` Table
Message threads between developers and businesses.

```sql
CREATE TABLE conversations (
    id BIGSERIAL PRIMARY KEY,
    developer_id BIGINT,
    business_id BIGINT,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL,
    developer_blocked_at TIMESTAMP,
    business_blocked_at TIMESTAMP,
    inbound_email_token VARCHAR,
    user_with_unread_messages_id INTEGER
);
```

**Key Constraints:**
- Unique combination of `developer_id` and `business_id`
- `inbound_email_token` must be unique (for email replies)

**Indexes:**
- `index_conversations_on_developer_id`
- `index_conversations_on_business_id`
- `index_conversations_on_developer_id_and_business_id` (unique)
- `index_conversations_on_inbound_email_token` (unique)

**Business Rules:**
- One conversation per developer-business pair
- Either party can block the conversation
- Email integration for replying to messages
- Unread message tracking

#### `messages` Table
Individual messages within conversations.

```sql
CREATE TABLE messages (
    id BIGSERIAL PRIMARY KEY,
    conversation_id BIGINT,
    sender_type VARCHAR,
    sender_id BIGINT,
    body TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL,
    body_html TEXT NOT NULL
);
```

**Key Constraints:**
- `conversation_id` foreign key to conversations table
- `body` and `body_html` required (HTML version auto-generated)
- `sender_type` polymorphic: "Developer" or "Business"
- `sender_id` references the appropriate sender table

**Indexes:**
- `index_messages_on_conversation_id`
- `index_messages_on_sender` (composite: sender_type, sender_id)

**Business Rules:**
- Messages are immutable once created
- HTML version auto-generated from plain text with link detection
- Polymorphic sender relationship (Developer or Business)

### Profile & Location Data

#### `locations` Table
Geographic information for developers with timezone support.

```sql
CREATE TABLE locations (
    id BIGSERIAL PRIMARY KEY,
    developer_id BIGINT,
    city VARCHAR,
    state VARCHAR,
    country VARCHAR,
    country_code VARCHAR,
    latitude DECIMAL,
    longitude DECIMAL,
    time_zone VARCHAR NOT NULL,
    utc_offset INTEGER NOT NULL,
    data JSONB,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

**Key Constraints:**
- `developer_id` foreign key to developers table
- `time_zone` and `utc_offset` required
- `latitude` and `longitude` required for valid location

**Indexes:**
- `index_locations_on_developer_id`

**Business Rules:**
- Automatic geocoding when city/state/country changes
- Timezone calculation based on coordinates
- Raw geocoding data stored in JSONB field
- Used for geographic filtering in search

#### `specialties` Table
Technical skills and specializations.

```sql
CREATE TABLE specialties (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR NOT NULL,
    developers_count INTEGER DEFAULT 0 NOT NULL,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

**Key Constraints:**
- `name` must be unique and present
- `developers_count` counter cache

**Indexes:**
- `index_specialties_on_name` (unique)

**Business Rules:**
- Counter cache maintained automatically
- Used for filtering and search facets

#### `specialty_tags` Table
Many-to-many junction table between developers and specialties.

```sql
CREATE TABLE specialty_tags (
    id BIGSERIAL PRIMARY KEY,
    specialty_id BIGINT NOT NULL,
    developer_id BIGINT NOT NULL,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

**Key Constraints:**
- `specialty_id` foreign key to specialties table
- `developer_id` foreign key to developers table

**Indexes:**
- `index_specialty_tags_on_specialty_id`
- `index_specialty_tags_on_developer_id`

**Foreign Keys:**
- `specialty_tags_specialty_id_fkey`
- `specialty_tags_developer_id_fkey`

#### `role_levels` Table
Experience level preferences for developers.

```sql
CREATE TABLE role_levels (
    id BIGSERIAL PRIMARY KEY,
    developer_id BIGINT,
    junior BOOLEAN,
    mid BOOLEAN,
    senior BOOLEAN,
    principal BOOLEAN,
    c_level BOOLEAN,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

**Key Constraints:**
- `developer_id` foreign key to developers table (unique)
- At least one level must be selected

**Indexes:**
- `index_role_levels_on_developer_id` (unique)

**Foreign Keys:**
- `role_levels_developer_id_fkey`

**Business Rules:**
- Multiple levels can be selected
- Used for filtering developer search results

#### `role_types` Table
Employment type preferences for developers.

```sql
CREATE TABLE role_types (
    id BIGSERIAL PRIMARY KEY,
    developer_id BIGINT,
    part_time_contract BOOLEAN,
    full_time_contract BOOLEAN,
    full_time_employment BOOLEAN,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

**Key Constraints:**
- `developer_id` foreign key to developers table (unique)
- At least one type must be selected

**Indexes:**
- `index_role_types_on_developer_id` (unique)

**Foreign Keys:**
- `role_types_developer_id_fkey`

**Business Rules:**
- Multiple types can be selected
- Used for filtering developer search results

### Payment & Subscription System

#### `pay_customers` Table
Stripe customer information (from Pay gem).

```sql
CREATE TABLE pay_customers (
    id BIGSERIAL PRIMARY KEY,
    owner_type VARCHAR,
    owner_id BIGINT,
    processor VARCHAR NOT NULL,
    processor_id VARCHAR,
    default BOOLEAN,
    data JSONB,
    deleted_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

**Key Constraints:**
- Polymorphic relationship to owner (User)
- `processor` typically "stripe"
- `processor_id` must be unique per processor

**Indexes:**
- `pay_customer_owner_index` (owner_type, owner_id, deleted_at, default)
- `index_pay_customers_on_processor_and_processor_id` (unique)

#### `pay_subscriptions` Table
Subscription management for businesses.

```sql
CREATE TABLE pay_subscriptions (
    id BIGSERIAL PRIMARY KEY,
    customer_id BIGINT NOT NULL,
    name VARCHAR NOT NULL,
    processor_id VARCHAR NOT NULL,
    processor_plan VARCHAR NOT NULL,
    quantity INTEGER DEFAULT 1 NOT NULL,
    status VARCHAR NOT NULL,
    trial_ends_at TIMESTAMP,
    ends_at TIMESTAMP,
    application_fee_percent DECIMAL(8,2),
    metadata JSONB,
    data JSONB,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL,
    current_period_start TIMESTAMP,
    current_period_end TIMESTAMP,
    metered BOOLEAN,
    pause_behavior VARCHAR,
    pause_starts_at TIMESTAMP,
    pause_resumes_at TIMESTAMP
);
```

**Key Constraints:**
- `customer_id` foreign key to pay_customers
- Unique combination of `customer_id` and `processor_id`
- `status` values: active, canceled, past_due, etc.

**Indexes:**
- `index_pay_subscriptions_on_customer_id_and_processor_id` (unique)
- `index_pay_subscriptions_on_metered`
- `index_pay_subscriptions_on_pause_starts_at`

**Foreign Keys:**
- `pay_subscriptions_customer_id_fkey`

#### `pay_charges` Table
Individual payment charges and transactions.

```sql
CREATE TABLE pay_charges (
    id BIGSERIAL PRIMARY KEY,
    customer_id BIGINT NOT NULL,
    subscription_id BIGINT,
    processor_id VARCHAR NOT NULL,
    amount INTEGER NOT NULL,
    currency VARCHAR,
    application_fee_amount INTEGER,
    amount_refunded INTEGER,
    metadata JSONB,
    data JSONB,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

**Key Constraints:**
- `customer_id` foreign key to pay_customers
- `subscription_id` foreign key to pay_subscriptions (optional)
- Unique combination of `customer_id` and `processor_id`
- `amount` in cents (integer)

**Indexes:**
- `index_pay_charges_on_customer_id_and_processor_id` (unique)
- `index_pay_charges_on_subscription_id`

**Foreign Keys:**
- `pay_charges_customer_id_fkey`
- `pay_charges_subscription_id_fkey`

### Notification System

#### `notifications` Table
In-app notification system using Noticed gem.
```sql
CREATE TABLE notifications (
    id BIGSERIAL PRIMARY KEY,
    recipient_type VARCHAR NOT NULL,
    recipient_id BIGINT NOT NULL,
    type VARCHAR NOT NULL,
    params JSONB,
    read_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

**Key Constraints:**
- Polymorphic relationship to recipient (User)
- `type` specifies notification class name
- `params` stores notification-specific data

**Indexes:**
- `index_notifications_on_recipient` (recipient_type, recipient_id)
- `index_notifications_on_read_at`

**Business Rules:**
- `read_at` NULL means unread notification
- Different notification types for different events
- Polymorphic design allows notifications for any model

#### `notification_tokens` Table
Push notification tokens for mobile apps.

```sql
CREATE TABLE notification_tokens (
    id BIGSERIAL PRIMARY KEY,
    platform VARCHAR NOT NULL,
    token VARCHAR NOT NULL,
    user_id BIGINT NOT NULL,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

**Key Constraints:**
- `user_id` foreign key to users table
- `platform` values: "ios", "android"
- `token` is the device-specific push token

**Indexes:**
- `index_notification_tokens_on_user_id`

**Foreign Keys:**
- `notification_tokens_user_id_fkey`

### Referral System

#### `referrals` Table
User referral tracking system.

```sql
CREATE TABLE referrals (
    id BIGSERIAL PRIMARY KEY,
    referred_user_id BIGINT NOT NULL,
    code VARCHAR NOT NULL,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL,
    referring_user_id BIGINT
);
```

**Key Constraints:**
- `referred_user_id` foreign key to users table
- `referring_user_id` foreign key to users table
- `code` is the referral code used

**Indexes:**
- `index_referrals_on_referred_user_id`
- `index_referrals_on_referring_user_id`

**Foreign Keys:**
- `referrals_referred_user_id_fkey`

**Business Rules:**
- Tracks which user referred another user
- Referral code stored for audit purposes
- Counter cache maintained on users table

### Business Process Tables

#### `businesses_hiring_invoice_requests` Table
Hiring invoice requests from businesses.

```sql
CREATE TABLE businesses_hiring_invoice_requests (
    id BIGSERIAL PRIMARY KEY,
    business_id BIGINT NOT NULL,
    billing_address TEXT NOT NULL,
    developer_name VARCHAR NOT NULL,
    start_date DATE NOT NULL,
    annual_salary INTEGER NOT NULL,
    employment_type INTEGER NOT NULL,
    position VARCHAR,
    feedback TEXT,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

**Key Constraints:**
- `business_id` foreign key to businesses table
- `employment_type` enum values (needs mapping)
- `annual_salary` in cents/currency units

**Indexes:**
- `index_businesses_hiring_invoice_requests_on_business_id`

**Foreign Keys:**
- `businesses_hiring_invoice_requests_business_id_fkey`

#### `developers_celebration_package_requests` Table
Celebration package requests from developers.

```sql
CREATE TABLE developers_celebration_package_requests (
    id BIGSERIAL PRIMARY KEY,
    developer_id BIGINT NOT NULL,
    address TEXT NOT NULL,
    company VARCHAR NOT NULL,
    position VARCHAR NOT NULL,
    start_date DATE NOT NULL,
    employment_type INTEGER NOT NULL,
    feedback TEXT,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

**Key Constraints:**
- `developer_id` foreign key to developers table
- `employment_type` enum values (needs mapping)

**Indexes:**
- `index_developers_celebration_package_requests_on_developer_id`

**Foreign Keys:**
- `developers_celebration_package_requests_developer_id_fkey`

### Hiring Agreements

#### `hiring_agreements_terms` Table
Legal terms and agreements.

```sql
CREATE TABLE hiring_agreements_terms (
    id BIGSERIAL PRIMARY KEY,
    body TEXT NOT NULL,
    active BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

**Key Constraints:**
- `body` contains the legal text
- Only one agreement can be active at a time

**Business Rules:**
- Version control for legal agreements
- Users must sign active agreement to send messages

#### `hiring_agreements_signatures` Table
User signatures on hiring agreements.

```sql
CREATE TABLE hiring_agreements_signatures (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    hiring_agreements_term_id BIGINT NOT NULL,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL,
    full_name VARCHAR,
    ip_address VARCHAR
);
```

**Key Constraints:**
- `user_id` foreign key to users table
- `hiring_agreements_term_id` foreign key to hiring_agreements_terms table

**Indexes:**
- `index_hiring_agreements_signatures_on_user_id`
- `index_hiring_agreements_signatures_on_hiring_agreements_term_id`

**Foreign Keys:**
- `hiring_agreements_signatures_user_id_fkey`
- `hiring_agreements_signatures_hiring_agreements_term_id_fkey`

### Analytics Tables

#### `analytics_events` Table
Event tracking for business intelligence.

```sql
CREATE TABLE analytics_events (
    id BIGSERIAL PRIMARY KEY,
    url VARCHAR NOT NULL,
    goal VARCHAR NOT NULL,
    value INTEGER DEFAULT 0 NOT NULL,
    tracked_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

**Business Rules:**
- Tracks user actions and conversions
- `goal` specifies the type of event
- `value` for monetary or numeric tracking

#### `analytics_search_queries` Table
Search analytics for understanding user behavior.

```sql
CREATE TABLE analytics_search_queries (
    id BIGSERIAL PRIMARY KEY,
    search_query VARCHAR,
    specialty_ids INTEGER[] DEFAULT '{}' NOT NULL,
    badges VARCHAR[] DEFAULT '{}' NOT NULL,
    role_levels VARCHAR[] DEFAULT '{}' NOT NULL,
    role_types VARCHAR[] DEFAULT '{}' NOT NULL,
    include_not_interested BOOLEAN,
    countries VARCHAR[] DEFAULT '{}' NOT NULL,
    utc_offsets INTEGER,
    sort VARCHAR,
    page INTEGER,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

**Business Rules:**
- Captures all search parameters for analysis
- Array fields for multi-select filters
- Helps optimize search functionality

### Open Startup Tables

#### `open_startup_revenue` Table
Revenue tracking for transparency.

```sql
CREATE TABLE open_startup_revenue (
    id BIGSERIAL PRIMARY KEY,
    occurred_on DATE NOT NULL,
    description VARCHAR NOT NULL,
    amount DECIMAL NOT NULL,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

#### `open_startup_expenses` Table
Expense tracking for transparency.

```sql
CREATE TABLE open_startup_expenses (
    id BIGSERIAL PRIMARY KEY,
    occurred_on DATE NOT NULL,
    description VARCHAR NOT NULL,
    url VARCHAR,
    amount DECIMAL NOT NULL,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

#### `open_startup_contributions` Table
Community contribution tracking.

```sql
CREATE TABLE open_startup_contributions (
    id BIGSERIAL PRIMARY KEY,
    occurred_on DATE NOT NULL,
    description VARCHAR NOT NULL,
    url VARCHAR,
    amount DECIMAL NOT NULL,
    created_at
TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

### File Storage Tables (Active Storage)

#### `active_storage_blobs` Table
File metadata storage.

```sql
CREATE TABLE active_storage_blobs (
    id BIGSERIAL PRIMARY KEY,
    key VARCHAR NOT NULL,
    filename VARCHAR NOT NULL,
    content_type VARCHAR,
    metadata TEXT,
    service_name VARCHAR NOT NULL,
    byte_size BIGINT NOT NULL,
    checksum VARCHAR,
    created_at TIMESTAMP NOT NULL
);
```

**Key Constraints:**
- `key` must be unique (file identifier)
- `service_name` specifies storage service (S3, local, etc.)

**Indexes:**
- `index_active_storage_blobs_on_key` (unique)

#### `active_storage_attachments` Table
Links files to model records.

```sql
CREATE TABLE active_storage_attachments (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR NOT NULL,
    record_type VARCHAR NOT NULL,
    record_id BIGINT NOT NULL,
    blob_id BIGINT NOT NULL,
    created_at TIMESTAMP NOT NULL
);
```

**Key Constraints:**
- Polymorphic relationship to any model
- Unique combination of record_type, record_id, name, blob_id
- `blob_id` foreign key to active_storage_blobs

**Indexes:**
- `index_active_storage_attachments_on_blob_id`
- `index_active_storage_attachments_uniqueness` (unique)

**Foreign Keys:**
- `active_storage_attachments_blob_id_fkey`

### Email Processing Tables

#### `action_mailbox_inbound_emails` Table
Inbound email processing (reply to conversations via email).

```sql
CREATE TABLE action_mailbox_inbound_emails (
    id BIGSERIAL PRIMARY KEY,
    status INTEGER DEFAULT 0 NOT NULL,
    message_id VARCHAR NOT NULL,
    message_checksum VARCHAR NOT NULL,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

**Key Constraints:**
- Unique combination of message_id and message_checksum
- `status` enum for processing state

**Indexes:**
- `index_action_mailbox_inbound_emails_uniqueness` (unique)

#### `inbound_emails` Table
Custom inbound email processing.

```sql
CREATE TABLE inbound_emails (
    id BIGSERIAL PRIMARY KEY,
    message_id BIGINT,
    postmark_message_id VARCHAR NOT NULL,
    payload JSONB NOT NULL,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

**Key Constraints:**
- `postmark_message_id` from email service
- `payload` contains full email data

**Indexes:**
- `index_inbound_emails_on_message_id`

## Migration Considerations for Spring Boot

### JPA Entity Mapping Strategy

#### Primary Key Strategy
- Use `@GeneratedValue(strategy = GenerationType.IDENTITY)` for auto-incrementing IDs
- Map PostgreSQL `BIGSERIAL` to Java `Long`

#### Timestamp Mapping
```java
@CreatedDate
@Column(name = "created_at", nullable = false, updatable = false)
private LocalDateTime createdAt;

@LastModifiedDate
@Column(name = "updated_at", nullable = false)
private LocalDateTime updatedAt;
```

#### Enum Mapping
```java
// For search_status in developers table
@Enumerated(EnumType.ORDINAL)
@Column(name = "search_status")
private SearchStatus searchStatus;

public enum SearchStatus {
    ACTIVELY_LOOKING(1),
    OPEN(2), 
    NOT_INTERESTED(3),
    INVISIBLE(4)
}
```

#### JSONB Mapping
```java
@JdbcTypeCode(SqlTypes.JSON)
@Column(name = "data", columnDefinition = "jsonb")
private Map<String, Object> data;
```

#### Full-Text Search
```java
// For textsearchable_index_col in developers
@Formula("to_tsvector('simple', coalesce(hero, '') || ' ' || coalesce(bio, ''))")
private String searchVector;
```

### Critical Constraints to Preserve

#### Unique Constraints
- `users.email` - Email uniqueness
- `users.authentication_token` - API token uniqueness
- `developers.public_profile_key` - Public URL uniqueness
- `conversations(developer_id, business_id)` - One conversation per pair
- `specialties.name` - Specialty name uniqueness

#### Foreign Key Relationships
All foreign key constraints must be preserved to maintain data integrity:
- User → Developer/Business (one-to-one)
- Developer → Location/RoleLevel/RoleType (one-to-one)
- Conversation → Developer/Business (many-to-one)
- Message → Conversation (many-to-one)
- SpecialtyTag → Developer/Specialty (many-to-one)

#### Check Constraints (to implement in Spring Boot)
- `response_rate` between 0 and 100
- At least one role level selected in `role_levels`
- At least one role type selected in `role_types`
- Valid coordinates in `locations` table

### Data Migration Strategy

#### Phase 1: Core Tables
1. `users` - Base authentication
2. `developers` - Developer profiles
3. `businesses` - Business profiles
4. `locations` - Geographic data

#### Phase 2: Relationship Tables
1. `specialties` - Skills taxonomy
2. `specialty_tags` - Developer skills
3. `role_levels` - Experience levels
4. `role_types` - Employment preferences

#### Phase 3: Communication
1. `conversations` - Message threads
2. `messages` - Individual messages
3. `notifications` - Notification system

#### Phase 4: Payment System
1. `pay_customers` - Stripe customers
2. `pay_subscriptions` - Active subscriptions
3. `pay_charges` - Payment history

#### Phase 5: Supporting Systems
1. File storage tables
2. Analytics tables
3. Admin/referral tables

### Performance Considerations

#### Essential Indexes to Maintain
- Full-text search index on `developers.textsearchable_index_col`
- Geographic search capabilities
- Conversation/message lookup performance
- User authentication lookup speed

#### Query Optimization
- Maintain counter caches (`developers_count`, `conversations_count`, `referrals_count`)
- Preserve pagination strategies
- Ensure search filter performance

---

**Next Steps**: Proceed to API endpoint documentation to map all current functionality and ensure complete feature parity in the Spring Boot migration.