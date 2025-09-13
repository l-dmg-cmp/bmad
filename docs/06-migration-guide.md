# 06: Migration Guide

## Introduction

This document provides a strategic guide for migrating the talent marketplace application from Ruby on Rails to a new technology stack consisting of a Java Spring Boot backend and a React frontend. The goal is to modernize the application, improve performance, and enhance scalability while maintaining the existing PostgreSQL database.

This guide leverages the detailed analysis from the preceding documents to offer a structured approach to the migration process.

## Guiding Principles

- **Phased Approach:** The migration should be conducted in phases to minimize risk and disruption.
- **Data Integrity:** The existing PostgreSQL database will be maintained, so ensuring data integrity is paramount.
- **Feature Parity:** The new application should achieve feature parity with the existing Ruby on Rails application.
- **API-First Design:** The new backend should be designed with an API-first approach to support the React frontend, mobile applications, and potential future integrations.

## Backend Migration (Ruby on Rails to Java Spring Boot)
## Proposed Architecture Diagram

Here is a diagram illustrating the proposed architecture for the new system:

```mermaid
graph TD
    subgraph "Browser/Mobile"
        A[React Frontend]
        B[Mobile App]
    end

    subgraph "Backend Services"
        C[Java Spring Boot API]
        D[Spring Security for Auth]
        E[Background Job Processor]
    end

    subgraph "Database"
        F[PostgreSQL]
    end

    subgraph "External Services"
        G[Stripe for Payments]
        H[Postmark for Emails]
    end

    A -- "REST API Calls (HTTPS)" --> C
    B -- "REST API Calls (HTTPS)" --> C
    C -- "JWT Auth" --> D
    C -- "Reads/Writes" --> F
    C -- "Triggers Jobs" --> E
    E -- "Reads/Writes" --> F
    C -- "API Calls" --> G
    C -- "API Calls" --> H
```

### 1. Database and Data Models

- **ORM:** Use Spring Data JPA as the Object-Relational Mapping (ORM) framework to interact with the PostgreSQL database.
- **Entity Classes:** Create Java entity classes that map to the existing database tables. The [`02-database-schema.md`](docs/02-database-schema.md) and [`03-data-models.md`](docs/03-data-models.md) documents will be essential references for this task.
- **Validations:** Replicate the validations from the Rails models in the Java entity classes using annotations like `@NotNull`, `@Size`, etc.

### 2. Business Logic

- **Service Layer:** Implement the business logic from the Rails models and controllers in a dedicated service layer in the Spring Boot application.
- **Authentication:** Use Spring Security to handle authentication and authorization. A JWT-based approach is recommended for the new API.
- **Payments:** Integrate with Stripe using the official Stripe Java library.
- **Background Jobs:** Replace Sidekiq with a Java-based solution like Quartz or Spring's built-in `@Async` and `@Scheduled` annotations.

### 3. API Development

- **RESTful API:** Design a comprehensive RESTful API that will be consumed by the React frontend. The existing API documented in [`04-api-endpoints.md`](docs/04-api-endpoints.md) can serve as a starting point, but it will need to be significantly expanded to support the full functionality of the web application.
- **DTOs:** Use Data Transfer Objects (DTOs) to control the data exposed by the API and to avoid circular dependencies.
- **Documentation:** Use a tool like Swagger/OpenAPI to document the new API.

## Frontend Migration (Rails Views to React)

### 1. Component-Based Architecture

- **React Components:** Rebuild the UI using React components. The existing ViewComponent structure, documented in [`05-features-and-ui.md`](docs/05-features-and-ui.md), can serve as a guide for identifying and structuring the new React components.
- **Styling:** Use Bootstrap for the base styling and component library. Custom styling can be applied as needed.
- **State Management:** For complex state management, consider using a library like Redux or the built-in React Context API.

### 2. API Integration

- **Data Fetching:** Use a library like Axios or the built-in `fetch` API to interact with the new Spring Boot backend API.
- **Authentication Flow:** Implement the login, registration, and session management flows to work with the new JWT-based authentication system.

## Proposed Migration Strategy

A phased, "strangler fig" pattern is recommended for this migration.

1.  **Build the Core API:** Start by building the core API in Spring Boot, focusing on user authentication, developer profiles, and business profiles.
2.  **Develop the React Frontend:** Simultaneously, begin development of the React frontend, initially consuming the new API for the core features.
3.  **Proxy and Redirect:** Use a reverse proxy to route traffic between the old Rails application and the new React/Spring Boot application. For example, all requests to `/app` could be routed to the new application, while the rest of the traffic goes to the old application.
4.  **Migrate Features Incrementally:** Migrate features one by one, from the Rails application to the new stack. For each feature, build the necessary API endpoints in Spring Boot and the corresponding UI in React.
5.  **Decommission the Rails App:** Once all features have been migrated, the old Ruby on Rails application can be decommissioned.

This phased approach will allow for a gradual rollout of the new application, reducing the risk of a "big bang" migration.