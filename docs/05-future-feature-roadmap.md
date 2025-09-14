# Future Feature Roadmap

This document outlines the roadmap for future feature development, based on the unimplemented API endpoints identified in the API integration audit.

## For Developers

### Feature: Full Conversation Management
- **Description:** Allows developers to initiate conversations with businesses.
- **Endpoints:**
  - `POST /api/conversations`

### Feature: Enhanced Developer Profile Creation
- **Description:** Enables the creation of new developer profiles.
- **Endpoints:**
  - `POST /api/developers`

### Feature: Advanced Developer Search
- **Description:** Provides the ability to search for developers based on various criteria.
- **Endpoints:**
  - `GET /api/developers/search`

### Feature: Notification Management
- **Description:** Complete management of user notifications, including push notification tokens.
- **Endpoints:**
  - `POST /api/notification_tokens`
  - `DELETE /api/notification_tokens/{token}`
  - `GET /api/notifications/user/{userId}`
  - `PUT /api/notifications/{notificationId}/read`

### Feature: User Notification Settings
- **Description:** Allows developers to view and update their notification settings.
- **Endpoints:**
  - `GET /api/settings/notifications`
  - `PUT /api/settings/notifications`

### Feature: User Logout
- **Description:** Provides a secure method for users to log out.
- **Endpoints:**
  - `DELETE /api/auth/logout`

## For Businesses

### Feature: Business Profile Creation
- **Description:** Allows new businesses to create their profiles on the platform.
- **Endpoints:**
  - `POST /api/businesses`

### Feature: Full Conversation Management
- **Description:** Allows businesses to initiate conversations with developers.
- **Endpoints:**
  - `POST /api/conversations`

### Feature: Notification Management
- **Description:** Complete management of user notifications, including push notification tokens.
- **Endpoints:**
  - `POST /api/notification_tokens`
  - `DELETE /api/notification_tokens/{token}`
  - `GET /api/notifications/user/{userId}`
  - `PUT /api/notifications/{notificationId}/read`

### Feature: User Notification Settings
- **Description:** Allows businesses to view and update their notification settings.
- **Endpoints:**
  - `GET /api/settings/notifications`
  - `PUT /api/settings/notifications`

### Feature: User Logout
- **Description:** Provides a secure method for users to log out.
- **Endpoints:**
  - `DELETE /api/auth/logout`

## For Admins

### Feature: Conversation Oversight
- **Description:** Enables administrators to view all conversations on the platform.
- **Endpoints:**
  - `GET /api/admin/conversations`

### Feature: Developer Visibility Control
- **Description:** Allows admins to control the visibility of developer profiles.
- **Endpoints:**
  - `POST /api/admin/developers/{id}/invisiblize`

### Feature: Referral Tracking
- **Description:** Provides access to referral data for administrative review.
- **Endpoints:**
  - `GET /api/admin/referrals`

### Feature: Specialty Management
- **Description:** Full CRUD functionality for managing developer specialties.
- **Endpoints:**
  - `POST /api/admin/specialties`
  - `PUT /api/admin/specialties/{id}`
  - `DELETE /api/admin/specialties/{id}`

### Feature: User-Specific Statistics
- **Description:** Allows admins to view detailed statistics for a specific user.
- **Endpoints:**
  - `GET /api/admin/stats/user/{id}`

### Feature: User Management
- **Description:** Provides a list of all users for administrative purposes.
- **Endpoints:**
  - `GET /api/admin/users`

### Feature: User Impersonation
- **Description:** Enables admins to log in as any user for support and troubleshooting.
- **Endpoints:**
  - `POST /api/admin/users/{id}/impersonate`