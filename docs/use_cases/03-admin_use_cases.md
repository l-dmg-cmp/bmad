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
## 5. View Admin Dashboard

Admins can view a dashboard with key metrics and system information.

```mermaid
sequenceDiagram
    participant Admin
    participant API
    participant AdminService
    participant Database

    Admin->>API: GET /api/v1/admin/dashboard
    API->>AdminService: getDashboardData()
    AdminService->>Database: Get user stats
    AdminService->>Database: Get conversation stats
    AdminService->>Database: Get system health
    Database-->>AdminService: Dashboard data
    AdminService-->>API: Dashboard data
    API-->>Admin: 200 OK (dashboard data)
```
## 6. Suspend/Ban User

Admins can suspend or ban a user for violating community guidelines.

```mermaid
sequenceDiagram
    participant Admin
    participant API
    participant AdminService
    participant Database

    Admin->>API: POST /api/v1/admin/users/{id}/suspend
    API->>AdminService: suspendUser(id)
    AdminService->>Database: Update user status to 'suspended'
    Database-->>AdminService: User suspended
    AdminService-->>API: User suspended
    API-->>Admin: 200 OK (user suspended)
```
## 7. Verify Profile

Admins can verify user profiles to increase trust on the platform.

```mermaid
sequenceDiagram
    participant Admin
    participant API
    participant AdminService
    participant Database

    Admin->>API: POST /api/v1/admin/users/{id}/verify
    API->>AdminService: verifyUser(id)
    AdminService->>Database: Update user status to 'verified'
    Database-->>AdminService: User verified
    AdminService-->>API: User verified
    API-->>Admin: 200 OK (user verified)
```
## 8. System Settings Management

Admins can manage system-wide settings.

```mermaid
sequenceDiagram
    participant Admin
    participant API
    participant AdminService
    participant Database

    Admin->>API: PUT /api/v1/admin/settings (updated settings)
    API->>AdminService: updateSettings(settings)
    AdminService->>Database: Save settings
    Database-->>AdminService: Settings saved
    AdminService-->>API: Settings saved
    API-->>Admin: 200 OK (settings updated)
```
## 9. Content Moderation

Admins can review and moderate user-generated content, such as messages and profile information.

```mermaid
sequenceDiagram
    participant Admin
    participant API
    participant AdminService
    participant Database

    Admin->>API: GET /api/v1/admin/content_reports
    API->>AdminService: getContentReports()
    AdminService->>Database: Find content reports
    Database-->>AdminService: List of reports
    AdminService-->>API: List of reports
    API-->>Admin: 200 OK (list of reports)

    Admin->>API: POST /api/v1/admin/content_reports/{id}/moderate (action)
    API->>AdminService: moderateContent(id, action)
    AdminService->>Database: Update content status
    Database-->>AdminService: Content moderated
    AdminService-->>API: Content moderated
    API-->>Admin: 200 OK (content moderated)
```