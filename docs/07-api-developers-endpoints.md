# API Endpoints for Developers

This document provides a detailed overview of the API endpoints related to developers.

## Create a new developer

Creates a new developer profile.

**Endpoint:** `POST /api/developers`

**Request Body:**

| Parameter | Type | Description |
| :--- | :--- | :--- |
| `name` | `string` | **Required.** The developer's full name. |
| `hero` | `string` | **Required.** A short, catchy headline for the developer's profile. |
| `bio` | `string` | A detailed biography of the developer. |
| `website` | `string` | The developer's personal website or portfolio. |
| `github` | `string` | The developer's GitHub profile URL. |
| `linkedin` | `string` | The developer's LinkedIn profile URL. |
| `twitter` | `string` | The developer's Twitter handle. |

**Example Request:**

```json
{
  "name": "John Doe",
  "hero": "Full-Stack Developer | Ruby on Rails & React",
  "bio": "Experienced developer with a passion for building beautiful and functional web applications.",
  "website": "https://johndoe.com",
  "github": "https://github.com/johndoe",
  "linkedin": "https://linkedin.com/in/johndoe",
  "twitter": "johndoe"
}
```

**Responses:**

- **`201 Created`**: The developer profile was successfully created.
- **`422 Unprocessable Entity`**: The request was invalid (e.g., missing required parameters).