# 10: New API Endpoints

## Introduction

This document outlines the new API endpoints that have been added to the application to support business search, a notification system, and advanced admin capabilities.

---

## Admin Endpoints

The following endpoints are available for administrative purposes and require admin-level authentication.

**Base URL:** `/api/admin`

### Specialties

#### `POST /api/admin/specialties`

Creates a new specialty.

**Controller:** [`AdminController.java`](backend/src/main/java/com/example/talentmarketplace/controller/AdminController.java)

**Request Body:**

| Parameter | Type | Description |
| :--- | :--- | :--- |
| `name` | `string` | The name of the specialty. |

**Responses:**

- **`201 Created`**: Successful creation.

#### `PUT /api/admin/specialties/{id}`

Updates an existing specialty.

**Controller:** [`AdminController.java`](backend/src/main/java/com/example/talentmarketplace/controller/AdminController.java)

**Request Body:**

| Parameter | Type | Description |
| :--- | :--- | :--- |
| `name` | `string` | The updated name of the specialty. |

**Responses:**

- **`200 OK`**: Successful update.

#### `DELETE /api/admin/specialties/{id}`

Deletes a specialty.

**Controller:** [`AdminController.java`](backend/src/main/java/com/example/talentmarketplace/controller/AdminController.java)

**Responses:**

- **`204 No Content`**: Successful deletion.

### User Management

#### `POST /api/admin/users/{id}/impersonate`

Impersonates a user, returning a new authentication token for that user.

**Controller:** [`AdminController.java`](backend/src/main/java/com/example/talentmarketplace/controller/AdminController.java)

**Responses:**

- **`200 OK`**: Successful impersonation.

  **Body:**

  ```json
  {
    "token": "new-user-authentication-token"
  }
  ```

#### `GET /api/admin/users`

Retrieves a paginated list of all users.

**Controller:** [`AdminController.java`](backend/src/main/java/com/example/talentmarketplace/controller/AdminController.java)

**Responses:**

- **`200 OK`**: A paginated list of users.

#### `GET /api/admin/conversations`

Retrieves a paginated list of all conversations.

**Controller:** [`AdminController.java`](backend/src/main/java/com/example/talentmarketplace/controller/AdminController.java)

**Responses:**

- **`200 OK`**: A paginated list of conversations.

#### `POST /api/admin/developers/{id}/invisiblize`

Makes a developer's profile invisible.

**Controller:** [`AdminController.java`](backend/src/main/java/com/example/talentmarketplace/controller/AdminController.java)

**Responses:**

- **`204 No Content`**: Successful operation.

### Referrals

#### `GET /api/admin/referrals`

Retrieves a paginated list of all referrals.

**Controller:** [`AdminController.java`](backend/src/main/java/com/example/talentmarketplace/controller/AdminController.java)

**Responses:**

- **`200 OK`**: A paginated list of referrals.

---

## Business Endpoints

**Base URL:** `/api/businesses`

#### `POST /api/businesses`

Creates a new business.

**Controller:** [`BusinessController.java`](backend/src/main/java/com/example/talentmarketplace/controller/BusinessController.java)

**Responses:**

- **`201 Created`**: Successful creation.

#### `GET /api/businesses/{id}`

Retrieves a business by its ID.

**Controller:** [`BusinessController.java`](backend/src/main/java/com/example/talentmarketplace/controller/BusinessController.java)

**Responses:**

- **`200 OK`**: The requested business.

#### `PUT /api/businesses/{id}`

Updates an existing business.

**Controller:** [`BusinessController.java`](backend/src/main/java/com/example/talentmarketplace/controller/BusinessController.java)

**Responses:**

- **`200 OK`**: The updated business.

---

## Notification Endpoints

**Base URL:** `/api/notifications`

#### `GET /api/notifications/user/{userId}`

Retrieves all notifications for a specific user.

**Controller:** [`NotificationController.java`](backend/src/main/java/com/example/talentmarketplace/controller/NotificationController.java)

**Responses:**

- **`200 OK`**: A list of notifications.

#### `PUT /api/notifications/{notificationId}/read`

Marks a notification as read.

**Controller:** [`NotificationController.java`](backend/src/main/java/com/example/talentmarketplace/controller/NotificationController.java)

**Responses:**

- **`204 No Content`**: Successful operation.

---

## Search Endpoints

**Base URL:** `/api/search`

#### `GET /api/search/businesses`

Searches for businesses based on specified criteria.

**Controller:** [`SearchController.java`](backend/src/main/java/com/example/talentmarketplace/controller/SearchController.java)

**Query Parameters:**

| Parameter | Type | Description |
| :--- | :--- | :--- |
| `name` | `string` | (Optional) The name of the business to search for. |
| `industry` | `string` | (Optional) The industry to filter by. |

**Responses:**

- **`200 OK`**: A paginated list of businesses matching the search criteria.