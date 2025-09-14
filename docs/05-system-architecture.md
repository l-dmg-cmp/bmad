# System Architecture Documentation
## RailsDevs Migration to Java Spring Boot + React

### Overview

This document outlines the proposed system architecture for the RailsDevs platform migration from Ruby on Rails to Java Spring Boot and React. The architecture is designed to be scalable, maintainable, and performant, leveraging modern cloud-native principles.

### Architectural Goals

- **Scalability**: Handle increasing user load and data volume
- **Maintainability**: Clear separation of concerns and modular design
- **Performance**: Fast response times for API and frontend
- **Reliability**: High availability and fault tolerance
- **Security**: Robust security measures at all layers
- **Developer Experience**: Efficient development and deployment workflows

### Proposed System Architecture

```mermaid
graph TD
    subgraph "User Interface"
        A[React Web Application] --> B{API Gateway}
        C[Mobile Apps] --> B
    end

    subgraph "Backend Services (Spring Boot)"
        B --> D[Authentication Service]
        B --> E[Developer Service]
        B --> F[Business Service]
        B --> G[Conversation Service]
        B --> H[Payment Service]
        B --> I[Notification Service]
        B --> J[Search Service]
        B --> K[Admin Service]
    end

    subgraph "Data & Infrastructure"
        D --> L[PostgreSQL Database]
        E --> L
        F --> L
        G --> L
        H --> L
        I --> L
        K --> L
        J --> M[Elasticsearch]
        E --> M
        
        subgraph "Message Queues"
            I --> N[RabbitMQ/Kafka]
            H --> N
        end

        subgraph "Caching"
            E --> O[Redis]
            F --> O
            G --> O
        end

        subgraph "File Storage"
            E --> P[AWS S3]
            F --> P
        end
    end

    subgraph "External Services"
        H --> Q[Stripe API]
        I --> R[Postmark API]
        I --> S[Push Notification Service]
        E --> T[Geocoder API]
    end

    style B fill:#f9f,stroke:#333,stroke-width:2px
    style L fill:#bbf,stroke:#333,stroke-width:2px
    style M fill:#bbf,stroke:#333,stroke-width:2px
    style N fill:#f9f,stroke:#333,stroke-width:2px
    style O fill:#f9f,stroke:#333,stroke-width:2px
    style P fill:#bbf,stroke:#333,stroke-width:2px
```

### Component Breakdown

#### 1. User Interface (UI)

**React Web Application:**
- **Framework**: React 18+ with Next.js for server-side rendering (SSR) and static site generation (SSG)
- **State Management**: Redux Toolkit or Zustand for global state
- **Styling**: TailwindCSS with component libraries (e.g., Shadcn/UI)
- **Routing**: React Router or Next.js File-based Routing
- **Forms**: React Hook Form with Zod for validation
- **Deployment**: Vercel or AWS Amplify for hosting

**Mobile Applications (iOS/Android):**
- **Existing**: Maintain compatibility with Turbo Native if possible during transition
- **Future**: React Native for cross-platform development
- **API Communication**: All communication via API Gateway

#### 2. API Gateway

- **Technology**: Spring Cloud Gateway or managed service (e.g., AWS API Gateway)
- **Responsibilities**:
  - Single entry point for all client requests
  - Request routing to appropriate microservices
  - Authentication and authorization (JWT validation)
  - Rate limiting and throttling
  - CORS management
  - Request/response logging and tracing

#### 3. Backend Microservices (Spring Boot)

**General Principles:**
- **Language**: Java 17+
- **Framework**: Spring Boot 3+
- **Database**: PostgreSQL with JPA/Hibernate
- **Containerization**: Docker for all services
- **Orchestration**: Kubernetes for deployment and scaling

**Service Breakdown:**

**a. Authentication Service:**
- **Responsibilities**: User registration, login, JWT generation, password management, email confirmation
- **Security**: Spring Security with password hashing (bcrypt)
- **Database**: `users` table

**b. Developer Service:**
- **Responsibilities**: CRUD for developer profiles, location management, specialties, role preferences, file uploads
- **Database**: `developers`, `locations`, `specialties`, `specialty_tags`, `role_levels`, `role_types`
- **Integrations**: AWS S3 for file storage, Geocoder API for location services, Elasticsearch for indexing

**c. Business Service:**
- **Responsibilities**: CRUD for business profiles, subscription management
- **Database**: `businesses`, `pay_customers`, `pay_subscriptions`
- **Integrations**: Payment Service

**d. Conversation Service:**
- **Responsibilities**: Conversation and message management, real-time messaging, blocking
- **Database**: `conversations`, `messages`
- **Real-time**: WebSocket with STOMP over RabbitMQ/Kafka for message broadcasting

**e. Payment Service:**
- **Responsibilities**: Stripe integration, checkout sessions, webhook processing, subscription status updates
- **Database**: `pay_charges`, `pay_subscriptions`
- **Integrations**: Stripe API, RabbitMQ/Kafka for payment events

**f. Notification Service:**
- **Responsibilities**: In-app notifications, email notifications, push notifications
- **Database**: `notifications`, `notification_tokens`
- **Integrations**: Postmark API, Push Notification Service (Firebase/APNS), RabbitMQ/Kafka for consuming events

**g. Search Service:**
- **Responsibilities**: Advanced developer search, filtering, sorting
- **Database**: Elasticsearch for search indexing
- **Data Sync**: Consumes events from Developer Service to keep index updated

**h. Admin Service:**
- **Responsibilities**: All administrative functions (user management, content moderation, analytics)
- **Database**: Access to all relevant tables with admin privileges
- **Security**: Requires ADMIN role for access

#### 4. Data & Infrastructure

**PostgreSQL Database:**
- **Hosting**: AWS RDS or managed PostgreSQL service
- **Schema**: Migrated from existing Rails schema
- **Replication**: Read replicas for scalability

**Elasticsearch:**
- **Hosting**: AWS OpenSearch or Elastic Cloud
- **Purpose**: Fast, complex search queries on developer profiles
- **Indexing**: Asynchronous indexing via message queue

**Redis:**
- **Hosting**: AWS ElastiCache or managed Redis service
- **Purpose**: Caching frequently accessed data (profiles, sessions), rate limiting

**RabbitMQ/Kafka:**
- **Hosting**: Managed message broker service
- **Purpose**: Asynchronous communication between services, event-driven architecture
- **Key Events**: `user_registered`, `profile_updated`, `payment_successful`, `message_sent`

**AWS S3:**
- **Purpose**: Storing user-uploaded files (avatars, cover images)
- **CDN**: CloudFront for fast image delivery

### Security Architecture

**Authentication:**
- JWT-based authentication for stateless APIs
- Short-lived access tokens, long-lived refresh tokens
- Secure token storage on client-side (HttpOnly cookies)

**Authorization:**
- Role-based access control (RBAC) with Spring Security
- `USER`, `ADMIN` roles
- Fine-grained permissions for specific actions (e.g., `edit_profile`, `send_message`)

**Data Security:**
- Encrypted communication (HTTPS/TLS)
- Encryption at rest for database and file storage
- Input validation and output encoding to prevent XSS
- Parameterized queries to prevent SQL injection

**Infrastructure Security:**
- Services deployed in private VPC
- Network policies to restrict inter-service communication
- Regular security audits and dependency scanning

### Deployment & DevOps

**CI/CD Pipeline:**
- **Source Control**: Git (GitHub/GitLab)
- **CI/CD Tool**: Jenkins, GitLab CI, or GitHub Actions
- **Pipeline Steps**:
  1. Code checkout
  2. Build and run unit/integration tests
  3. Static code analysis (SonarQube)
  4. Build Docker image
  5. Push image to container registry (ECR/Docker Hub)
  6. Deploy to Kubernetes cluster

**Infrastructure as Code (IaC):**
- **Tool**: Terraform or AWS CloudFormation
- **Purpose**: Provisioning and managing cloud resources (database, cache, message queue, etc.)

**Monitoring & Logging:**
- **Monitoring**: Prometheus and Grafana for metrics and dashboards
- **Logging**: ELK Stack (Elasticsearch, Logstash, Kibana) or managed service (e.g., Datadog)
- **Tracing**: OpenTelemetry for distributed tracing across services
- **
Alerting**: Alertmanager for notifications on critical issues

### Migration Strategy

**Phase 1: Foundation Setup**
- Provision core infrastructure using IaC (VPC, database, Kubernetes cluster)
- Set up CI/CD pipeline
- Implement Authentication Service with JWT

**Phase 2: Backend Service Migration**
- Migrate one service at a time, starting with Developer and Business services
- Implement REST APIs with full functionality
- Write comprehensive unit and integration tests
- Ensure data is correctly migrated and synchronized

**Phase 3: Frontend Development**
- Develop React application in parallel with backend migration
- Use mocked APIs or a temporary BFF (Backend for Frontend)
- Gradually connect to newly migrated backend services

**Phase 4: Data Migration**
- Plan for a phased or downtime-based data migration
- Write and test migration scripts thoroughly
- Perform a dry run in a staging environment
- Final data migration during a planned maintenance window

**Phase 5: Go-Live**
- Deploy all services to production
- Update DNS to point to the new application
- Monitor system closely for any issues
- Gradual rollout using feature flags or canary deployments if possible

---

**Next Steps**: Proceed to consistency validation to ensure that the database schema, API endpoints, and user journeys are all aligned and fully cover the original application's functionality.