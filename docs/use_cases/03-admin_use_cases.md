# Admin Use Cases

This document outlines the key use cases for the Admin user profile.

## 1. User Management

Admins can view and manage all users (Developers and Businesses).

```mermaid
sequenceDiagram
    participant Admin
    participant API
    participant AdminService
    participant Database

    Admin->>API: GET /api/v1/admin/users
    API->>AdminService: getUsers()
    AdminService->>Database: Find all Users
    Database-->>AdminService: List of users
    AdminService-->>API: List of users
    API-->>Admin: 200 OK (list of users)
## 2. View All Conversations

Admins can view all conversations between Developers and Businesses.

```mermaid
sequenceDiagram
    participant Admin
    participant API
    participant AdminService
    participant Database

    Admin->>API: GET /api/v1/admin/conversations
    API->>AdminService: getConversations()
    AdminService->>Database: Find all Conversations
    Database-->>AdminService: List of conversations
    AdminService-->>API: List of conversations
    API-->>Admin: 200 OK (list of conversations)
```
## 3. Manage Site Content

Admins can manage site-wide content, such as specialties.

```mermaid
sequenceDiagram
    participant Admin
    participant API
    participant AdminService
    participant Database

    Admin->>API: POST /api/v1/admin/specialties (specialty data)
    API->>AdminService: createSpecialty(specialtyData)
    AdminService->>Database: Save Specialty
    Database-->>AdminService: Specialty created
    AdminService-->>API: Specialty created
    API-->>Admin: 201 Created (specialty)
```
## 4. Impersonate User

Admins can impersonate a user to troubleshoot issues.

```mermaid
sequenceDiagram
    participant Admin
    participant API
    participant AdminService
    participant Session

    Admin->>API: POST /api/v1/admin/impersonate (user_id)
    API->>AdminService: impersonateUser(user_id)
    AdminService->>Session: Store original_admin_id
    AdminService->>Session: Set current_user_id = user_id
    AdminService-->>API: Impersonation successful
    API-->>Admin: 200 OK (redirect to user's view)
```