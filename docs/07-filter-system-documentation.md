# Filter System Documentation

This document provides a comprehensive overview of the developer search filter system, detailing the backend implementation, frontend integration, and API endpoints.

## 1. Backend

### 1.1. Database Schema

The filter functionality relies on the following entities and their relationships:

- **Developer**: The main entity, linked to `User`, `RoleLevel`, `RoleType`, and `Specialty`.
- **RoleLevel**: Represents different seniority levels (e.g., Junior, Mid-Level, Senior).
- **RoleType**: Defines employment types (e.g., Full-time, Part-time, Contract).
- **Specialty**: Lists various technical skills (e.g., Java, React, Python).
- **specialty_tags**: A join table that manages the many-to-many relationship between `Developer` and `Specialty`.

### 1.2. API Endpoints

The following API endpoints are used to power the search and filter functionality:

- **`GET /api/specialties`**: Retrieves a list of all available specialties.
- **`GET /api/developers/search`**: The main search endpoint, which accepts the following query parameters:
  - `roleLevels`: A list of role level IDs.
  - `roleTypes`: A list of role type IDs.
  - `specialties`: A list of specialty IDs.
  - `location`: A string for location-based filtering.
  - `query`: A general search query.
  - `page`: The page number for pagination.

### 1.3. Search Logic

The search logic is implemented using the **JPA Criteria API** and the `DeveloperSpecification` class. This class dynamically builds queries based on the provided filter criteria, ensuring efficient and flexible database searches.

## 2. Frontend

### 2.1. State Management

The frontend manages the filter state using the `useState` hook in the `DeveloperSearchPage` component. The `useSearchDevelopers` custom hook, powered by **TanStack Query**, handles API requests and caching.

### 2.2. Components

The following components are involved in the filter system:

- **`DeveloperSearchPage`**: The main page that orchestrates the search and filter functionality.
- **`SearchForm`**: The form that allows users to input their search criteria.
- **`DeveloperCard`**: The component that displays individual developer profiles.

### 2.3. Data Flow

1. The `DeveloperSearchPage` component initializes the filter state.
2. The `useSearchDevelopers` hook sends an API request to the `/api/developers/search` endpoint with the current filter state.
3. The backend processes the request and returns a list of matching developers.
4. The `DeveloperSearchPage` component receives the data and renders the `DeveloperCard` components.