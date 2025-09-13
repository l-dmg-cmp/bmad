# 04: API Endpoints

## Introduction

This document provides a detailed overview of the API endpoints available in the talent marketplace application. Currently, the API is primarily used for mobile application authentication and push notification management.

This documentation will be a key resource for the mobile development team and will serve as a baseline for future API development during and after the migration to Java Spring Boot.

## Authentication

All API endpoints, unless otherwise specified, require token-based authentication. The token is provided in the `Authorization` header of the request:

```
Authorization: Bearer <your-auth-token>
```

## API Versioning

The API is versioned through the URL. The current version is `v1`.

**Base URL:** `/api/v1`

---

## Endpoints

### Authentication

#### `POST /api/v1/auth`

Authenticates a user and returns an authentication token.

**Controller:** [`api/v1/auths_controller.rb`](original/app/controllers/api/v1/auths_controller.rb)

**Request Body:**

| Parameter | Type | Description |
| :--- | :--- | :--- |
| `email` | `string` | The user's email address. |
| `password` | `string` | The user's password. |

**Responses:**

- **`200 OK`**: Successful authentication.

  **Body:**

  ```json
  {
    "token": "user-authentication-token",
    "id": "user-hash-id"
  }
  ```

- **`401 Unauthorized`**: Invalid credentials.

  **Body:**

  ```json
  {
    "error": "Invalid Email or password."
  }
  ```

#### `DELETE /api/v1/auth`

Signs out the user and, if a notification token is provided, deletes it.

**Controller:** [`api/v1/auths_controller.rb`](original/app/controllers/api/v1/auths_controller.rb)

**Request Body:**

| Parameter | Type | Description |
| :--- | :--- | :--- |
| `token` | `string` | (Optional) The push notification token to be deleted. |

**Responses:**

- **`200 OK`**: Successful sign out.

  **Body:**

  ```json
  {}
  ```

---

### Push Notifications

#### `POST /api/v1/notification_tokens`

Creates or finds a push notification token for the current user. This is used to register a device for push notifications.

**Controller:** [`api/v1/notification_tokens_controller.rb`](original/app/controllers/api/v1/notification_tokens_controller.rb)

**Request Body:**

| Parameter | Type | Description |
| :--- | :--- | :--- |
| `token` | `string` | The push notification token from the device. |
| `platform` | `string` | The mobile platform (e.g., `ios`, `android`). |

**Responses:**

- **`201 Created`**: The token was successfully created or found.

  **Body:**

  ```json
  {}
  ```

- **`422 Unprocessable Entity`**: The request was invalid (e.g., missing parameters).
---

### Developers

For endpoints related to creating, updating, and managing developer profiles, please see the [Developer API Endpoints](docs/07-api-developers-endpoints.md) documentation.

---

### Business, Notification, and Admin Endpoints

For all new endpoints related to business search, notifications, and admin capabilities, please see the [New API Endpoints](docs/10-new-api-endpoints.md) documentation.