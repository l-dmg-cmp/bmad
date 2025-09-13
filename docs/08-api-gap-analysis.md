# API Gap Analysis

This document outlines the gap analysis of the current Spring Boot API against the use case documentation.

## Developer Use Cases

| Use Case | Status | Notes |
|---|---|---|
| 1. Create Profile | Covered | The functionality is split between `POST /api/auth/register` and `POST /api/developers`. |
| 2. Update Profile | Covered | `PUT /api/developers/{id}` exists. |
| 3. View Profile | Covered | `GET /api/developers/{id}` exists. |
| 4. Search for Businesses | Missing | No endpoint for searching businesses exists in `BusinessController`. |
| 5. Send Message to Business | Covered | `POST /api/conversations` and `POST /api/messages` exist. |
| 6. View Conversations | Covered | `GET /api/conversations` exists. |
| 7. View Notifications | Missing | No endpoint for viewing notifications exists. |

## Business Use Cases

| Use Case | Status | Notes |
|---|---|---|
| 1. Create Company Profile | Covered | The functionality is split between `POST /api/auth/register` and `POST /api/businesses`. |
| 2. Update Company Profile | Covered | `PUT /api/businesses/{id}` exists. |
| 3. View Company Profile | Covered | `GET /api/businesses/{id}` exists. |
| 4. Search for Developers | Covered | `GET /api/developers/search` exists. |
| 5. Initiate Conversation with Developer | Covered | `POST /api/conversations` exists. |
| 6. View Conversations | Covered | `GET /api/conversations` exists. |
| 7. View Notifications | Missing | No endpoint for viewing notifications exists. |

## Admin Use Cases

| Use Case | Status | Notes |
|---|---|---|
| 1. User Management | Covered | `GET /api/admin/users` exists. |
| 2. View All Conversations | Covered | `GET /api/admin/conversations` exists. |
| 3. Manage Site Content | Missing | No endpoint for managing site content (e.g., specialties) exists. |
| 4. Impersonate User | Missing | No endpoint for impersonating a user exists. |