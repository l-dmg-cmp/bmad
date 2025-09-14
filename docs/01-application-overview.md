# RailsDevs Application Overview
## Migration Documentation for Java Spring Boot + React

### Executive Summary

**RailsDevs** is a reverse job board platform specifically designed for Ruby on Rails developers. Unlike traditional job boards where developers search for jobs, RailsDevs allows developers to create profiles and businesses to search for and contact developers directly. This creates a marketplace where talent is showcased and businesses can discover the right developers for their needs.

### Application Identity

- **Name**: RailsDevs
- **Purpose**: Reverse job board for Rails developers
- **Current Technology**: Ruby on Rails 7.0.8, Ruby 3.3.0
- **Target Migration**: Java Spring Boot + React
- **Business Model**: Subscription-based platform with Stripe integration

### Core Value Propositions

1. **Empowering Independent Developers**: Provides a platform for developers to showcase skills and be discovered
2. **Public Transparency**: All development happens in public with open metrics
3. **Safe & Inclusive Environment**: Strong focus on creating a welcoming community

### Application Architecture Overview

#### Current Technology Stack

**Backend Framework & Language:**
- Ruby on Rails 7.0.8
- Ruby 3.3.0
- PostgreSQL 13+ (primary database)
- Redis (caching, sessions, background jobs)

**Frontend Technologies:**
- Hotwire/Turbo Rails (SPA-like experience)
- Stimulus.js (JavaScript framework)
- TailwindCSS (styling)
- ViewComponent (component architecture)
- esbuild (JavaScript bundling)

**Key Dependencies:**
- **Authentication**: Devise (user authentication)
- **Authorization**: Pundit (policy-based authorization)
- **Payments**: Stripe + Pay gem (subscription management)
- **Background Jobs**: Sidekiq (asynchronous processing)
- **File Storage**: Active Storage + AWS S3
- **Search**: pg_search (PostgreSQL full-text search)
- **Notifications**: Noticed gem (in-app notifications)
- **Geocoding**: Geocoder gem (location services)
- **Email**: Postmark (transactional emails)
- **Monitoring**: Scout APM, Honeybadger (error tracking)
- **Mobile**: Turbo Native support (iOS/Android apps)

#### Database Architecture

The application uses PostgreSQL with the following core entities:

**Primary Entities:**
- [`User`](original/app/models/user.rb:1) - Base authentication entity
- [`Developer`](original/app/models/developer.rb:1) - Developer profiles with skills and preferences  
- [`Business`](original/app/models/business.rb:1) - Company profiles seeking developers
- [`Conversation`](original/app/models/conversation.rb:1) - Message threads between developers and businesses
- [`Message`](original/app/models/message.rb:1) - Individual messages within conversations

**Supporting Entities:**
- [`Location`](original/app/models/location.rb:1) - Geographic data with timezone support
- [`Specialty`](original/app/models/specialty.rb:1) - Technical skills/specialties (Rails, React, etc.)
- [`RoleLevel`](original/app/models/role_level.rb:1) - Experience levels (junior, mid, senior, principal, c-level)
- [`RoleType`](original/app/models/role_type.rb:1) - Employment preferences (part-time, full-time, contract)
- [`Referral`](original/db/schema.rb:399) - User referral system
- [`Notification`](original/db/schema.rb:235) - In-app notification system

**Payment & Subscription:**
- Pay gem integration (pay_customers, pay_subscriptions, pay_charges)
- Stripe webhook handling
- Hiring agreement signatures

### Core Business Logic

#### User Types & Roles

**1. Developers**
- Create detailed profiles with bio, skills, location, and preferences
- Set availability status (actively looking, open, not interested, invisible)
- Specify role levels and types they're interested in
- Manage salary/hourly rate expectations
- Respond to messages from businesses
- Can be featured (paid promotion)

**2. Businesses** 
- Create company profiles
- Browse and search developer profiles
- Send cold messages to developers (requires subscription)
- Manage conversations with developers
- Pay subscription fees for platform access
- Request hiring invoices and celebration packages

**3. Administrators**
- Manage platform content and users
- Handle specialties, hiring agreements
- Monitor conversations and transactions
- Manage referrals and analytics

#### Subscription Model

**Business Subscriptions (via Stripe):**
- Businesses must have active subscriptions to contact developers
- Multiple pricing tiers (part_time, full_time plans)
- Hiring fee structure for successful placements
- Stripe integration for payment processing

**Developer Access:**
- Free profile creation and management
- Free to receive and respond to messages
- Optional paid features (profile featuring)

#### Communication System

**Cold Messages:**
- Businesses initiate contact with developers
- Requires active subscription and signed hiring agreement
- Hiring fee agreement required for first contact
- Email notifications and in-app notifications

**Ongoing Conversations:**
- Thread-based messaging system
- Real-time updates via Turbo Streams
- Email integration (reply via email)
- Message blocking functionality
- Read/unread status tracking

#### Search & Discovery

**Developer Search Features:**
- Full-text search across bios and descriptions
- Filter by specialties, role levels, role types
- Geographic filtering (country, timezone)
- Availability status filtering
- Pagination with paywall for non-subscribers

**Search Analytics:**
- Track search queries and filters used
- Analytics for business intelligence

### Key Features & Functionality

#### Developer Profile Management
- Rich text bio and hero sections
- Avatar and cover image uploads
- Social media profile links (GitHub, LinkedIn, Twitter, etc.)
- Location with automatic geocoding and timezone detection
- Specialty tags (many-to-many relationship)
- Role level and type preferences
- Salary/rate expectations
- Scheduling link integration
- Search status management
- Profile completion tracking
- Public profile URLs with unique keys

#### Business Features
- Company profile creation
- Developer search and filtering
- Cold message sending (with restrictions)
- Conversation management
- Subscription management via Stripe
- Hiring invoice requests
- Notification preferences

#### Administrative Features
- User management and impersonation
- Specialty management
- Conversation monitoring
- Transaction oversight
- Hiring agreement management
- Analytics and reporting
- Referral tracking

#### Notification System
- In-app notifications using Noticed gem
- Email notifications via Postmark
- Push notifications for mobile apps
- Notification preferences per user type
- Read/unread status tracking

#### Analytics & Tracking
- Search query analytics
- Event tracking (profile creation, messaging, etc.)
- Open startup metrics (revenue, expenses, contributions)
- Fathom Analytics integration
- Performance monitoring via Scout APM

### Technical Integrations

#### Payment Processing
- **Stripe Integration**: Complete subscription management
- **Webhook Handling**: Real-time payment status updates
- **Multiple Plans**: Different pricing tiers
- **Hiring Fees**: Commission structure for successful placements

#### Email Services
- **Postmark**: Transactional email delivery
- **Action Mailbox**: Inbound email processing (reply to conversations via email)
- **Email Templates**: Comprehensive mailer system

#### File Storage
- **Active Storage**: Rails file attachment system
- **AWS S3**: Cloud file storage
- **Image Processing**: Avatar and cover image handling

#### Mobile Applications
- **Turbo Native**: iOS and Android app support
- **Path Configuration**: Mobile-specific routing
- **Push Notifications**: Mobile notification delivery

#### External APIs
- **Geocoding**: Location resolution and timezone detection
- **RevenueCat**: Mobile app subscription management (webhook integration)

### Internationalization
- Multi-language support (English, French, Spanish, Chinese, Portuguese)
- Locale-aware routing
- Translation management via i18n-tasks

### Security Features
- **Devise Authentication**: Secure user authentication
- **Pundit Authorization**: Policy-based access control
- **Rate Limiting**: Rack::Attack for API protection
- **CSRF Protection**: Standard Rails security
- **Invisible Captcha**: Bot protection
- **Account Suspension**: Moderation capabilities

### Performance & Monitoring
- **Scout APM
**: Application performance monitoring
- **Honeybadger**: Error tracking and alerting
- **Sidekiq**: Background job processing with Redis
- **Caching**: Redis-based caching strategy
- **Database Optimization**: PostgreSQL with proper indexing

### Development & Deployment
- **Version Control**: Git-based development
- **Testing**: Minitest with system tests using Selenium
- **Code Quality**: StandardRB for Ruby style guide
- **Asset Pipeline**: esbuild + TailwindCSS compilation
- **Background Jobs**: Sidekiq for asynchronous processing
- **Deployment**: Heroku-style deployment (Procfile included)

### Migration Considerations for Spring Boot + React

#### Backend Migration (Rails → Spring Boot)
**Advantages of Migration:**
- **Performance**: Java/JVM performance benefits
- **Ecosystem**: Rich Java ecosystem and tooling
- **Scalability**: Better horizontal scaling options
- **Team Skills**: If team has Java expertise
- **Enterprise Integration**: Better enterprise system integration

**Key Migration Challenges:**
1. **ActiveRecord → JPA/Hibernate**: ORM mapping differences
2. **Rails Conventions**: Need to recreate Rails' convention-over-configuration
3. **Background Jobs**: Sidekiq → Spring's @Async or message queues
4. **File Storage**: Active Storage → Spring Boot file handling
5. **Authentication**: Devise → Spring Security
6. **Authorization**: Pundit → Spring Security + custom policies

#### Frontend Migration (Hotwire → React)
**Advantages of Migration:**
- **Modern SPA**: Full single-page application experience
- **Component Reusability**: Better component architecture
- **Developer Experience**: Rich debugging and development tools
- **Mobile Integration**: Better mobile app integration possibilities
- **State Management**: Sophisticated state management options

**Key Migration Challenges:**
1. **Server-Side Rendering**: Hotwire's server-rendered approach → client-side rendering
2. **Real-time Updates**: Turbo Streams → WebSocket/SSE implementation
3. **Form Handling**: Rails form helpers → React form libraries
4. **Navigation**: Turbo navigation → React Router
5. **SEO Considerations**: Server-rendered → client-rendered SEO implications

### Critical Success Factors for Migration

1. **Database Schema Preservation**: Maintain exact database structure and relationships
2. **API Compatibility**: Ensure mobile apps continue working during migration
3. **User Experience Continuity**: Maintain current UX patterns and workflows
4. **Payment Integration**: Seamless Stripe integration preservation
5. **Email System**: Maintain email notification and processing capabilities
6. **Search Functionality**: Preserve search performance and features
7. **File Upload/Storage**: Maintain file handling capabilities
8. **Background Processing**: Preserve asynchronous job processing
9. **Multi-language Support**: Maintain internationalization features
10. **Security**: Preserve authentication, authorization, and security features

### Business Impact Assessment

**High-Risk Areas Requiring Careful Migration:**
- Payment processing and subscription management
- Email processing (inbound/outbound)
- File upload and storage systems
- Search functionality and performance
- Real-time messaging and notifications
- Mobile app API compatibility

**Medium-Risk Areas:**
- User authentication and authorization
- Admin panel functionality
- Analytics and reporting
- Background job processing

**Lower-Risk Areas:**
- Static content pages
- Basic CRUD operations
- Form handling
- Basic routing

### Recommended Migration Strategy

1. **Phase 1**: Database and Core API Migration
   - Migrate database schema to Spring Boot
   - Implement core REST APIs
   - Ensure mobile app compatibility

2. **Phase 2**: Authentication and Authorization
   - Implement Spring Security
   - Migrate user management
   - Implement policy-based authorization

3. **Phase 3**: Business Logic Migration
   - Payment processing integration
   - Email system migration
   - Search functionality
   - Background job processing

4. **Phase 4**: Frontend Migration
   - React application development
   - Component library creation
   - State management implementation
   - Real-time features

5. **Phase 5**: Advanced Features
   - Admin panel migration
   - Analytics integration
   - Performance optimization
   - Mobile app updates

### Success Metrics

- **Functional Parity**: 100% feature compatibility
- **Performance**: Maintain or improve current response times
- **User Experience**: Zero disruption to existing user workflows
- **Mobile Compatibility**: Maintain API compatibility for mobile apps
- **Data Integrity**: Zero data loss during migration
- **Security**: Maintain or improve current security posture

---

**Next Steps**: Proceed to detailed database schema documentation to ensure complete understanding of data relationships and constraints for migration planning.