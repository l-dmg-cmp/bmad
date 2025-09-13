# Admin Features Implementation Plan

This document outlines the plan to implement the missing administrative features in the Spring Boot API to achieve feature parity with the original Rails application.

## 1. High-Level Architecture

The new admin endpoints will be grouped under the `/api/admin` path and secured to be accessible only by users with an `ADMIN` role. This will be enforced using Spring Security's method-level security annotations (`@PreAuthorize("hasRole('ADMIN')")`).

A new `AdminController` will be created to house the admin-specific endpoints, and a corresponding `AdminService` will contain the business logic for these operations.

## 2. Feature Implementation Details

### 2.1. User Management

*   **Endpoint:** `GET /api/admin/users`
*   **Description:** List all users (developers and businesses) with support for pagination and search by email or name.
*   **Implementation Steps:**
    1.  Create a new `AdminService` with a `getUsers` method that queries the `UserRepository`.
    2.  Implement a `UserSpecification` for filtering and searching.
    3.  Create an `AdminController` with a `getUsers` endpoint that calls the `AdminService`.
    4.  Secure the endpoint to be accessible only by admins.

### 2.2. Conversation Management

*   **Endpoint:** `GET /api/admin/conversations`
*   **Description:** List all conversations on the platform with pagination.
*   **Implementation Steps:**
    1.  Add a `getConversations` method to the `AdminService` that queries the `ConversationRepository`.
    2.  Add a `getConversations` endpoint to the `AdminController`.
    3.  Secure the endpoint for admin access only.

### 2.3. Profile Moderation

*   **Endpoint:** `POST /api/admin/developers/{id}/invisiblize`
*   **Description:** Allows an admin to hide a developer's profile from public view.
*   **Implementation Steps:**
    1.  Add an `invisiblizeDeveloper` method to the `AdminService`.
    2.  This method will set the `search_status` of the developer to `NOT_INTERESTED`.
    3.  Add an `invisiblizeDeveloper` endpoint to the `AdminController`.
    4.  Secure the endpoint for admin access.

### 2.4. User Impersonation

*   **Endpoint:** `POST /api/admin/impersonate` and `DELETE /api/admin/impersonate`
*   **Description:** Admins can start and stop impersonating a user.
*   **Implementation Steps:**
    1.  Create a new `ImpersonationService` to handle the logic of creating a new JWT token with the impersonated user's details.
    2.  The `startImpersonation` method will return a new token.
    3.  The `stopImpersonation` will be handled on the client-side by discarding the impersonation token.
    4.  Add `startImpersonation` and `stopImpersonation` endpoints to the `AdminController`.
    5.  Secure these endpoints for admin access.

### 2.5. Referral Management

*   **Endpoint:** `GET /api/admin/referrals`
*   **Description:** List all users with referral codes.
*   **Implementation Steps:**
    1.  Add a `getReferrals` method to the `AdminService` that queries the `UserRepository` for users with non-null referral codes.
    2.  Add a `getReferrals` endpoint to the `AdminController`.
    3.  Secure the endpoint for admin access.

## 3. Mermaid Diagram of Admin Endpoints

```mermaid
graph TD
    subgraph Admin API Endpoints
        A[GET /api/admin/users] --> B{AdminService.getUsers}
        C[GET /api/admin/conversations] --> D{AdminService.getConversations}
        E[POST /api/admin/developers/{id}/invisiblize] --> F{AdminService.invisiblizeDeveloper}
        G[POST /api/admin/impersonate] --> H{ImpersonationService.startImpersonation}
        I[DELETE /api/admin/impersonate] --> J[Client-side token discard]
        K[GET /api/admin/referrals] --> L{AdminService.getReferrals}
    end

    subgraph Security
        M{Spring Security} -- @PreAuthorize("hasRole('ADMIN')") --> A
        M -- @PreAuthorize("hasRole('ADMIN')") --> C
        M -- @PreAuthorize("hasRole('ADMIN')") --> E
        M -- @PreAuthorize("hasRole('ADMIN')") --> G
        M -- @PreAuthorize("hasRole('ADMIN')") --> I
        M -- @PreAuthorize("hasRole('ADMIN')") --> K
    end
```

## 4. Next Steps

1.  **User Approval:** Present this plan to the user for approval.
2.  **Implementation:** Once approved, proceed with the implementation of the new admin features.
3.  **Testing:** Write comprehensive tests for the new functionalities.
4.  **Documentation:** Update the Swagger/OpenAPI documentation.

This plan ensures that all critical administrative features from the original Rails application are implemented in the new Spring Boot API, providing a complete and robust backend for the Talent Marketplace.