# Component Props, States, and API Integration
## RailsDevs Migration to React

### 1. Overview

This document specifies the props, states, and API integration patterns for the React components. It serves as a technical guide for developers implementing the frontend.

### 2. Button Component (`Button.tsx`)

#### Props

```typescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary';
  size?: 'sm' | 'base' | 'lg';
  isLoading?: boolean;
}
```

#### States

- **`isLoading`**: When `true`, the button will display a loading spinner and be disabled.

#### API Integration

- The `onClick` handler will typically trigger an API call. The `isLoading` prop should be set to `true` while the API call is in progress.

### 3. Text Input Component (`Input.tsx`)

#### Props

```typescript
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  helperText?: string;
}
```

#### States

- **`error`**: When a string is provided, the input will display in an error state with the error message.

#### API Integration

- The `onChange` handler will update the component's state. The value will be sent to the API when the form is submitted.

### 4. Developer Card Component (`DeveloperCard.tsx`)

#### Props

```typescript
interface DeveloperCardProps {
  developer: Developer;
}

interface Developer {
  id: number;
  name: string;
  title: string;
  avatarUrl: string;
  skills: string[];
  location: string;
}
```

#### States

- This component is primarily presentational and will not have its own internal state.

#### API Integration

- The `developer` prop will be populated with data from the `/api/v1/developers` endpoint.

### 5. Developer Search Page (`DeveloperSearchPage.tsx`)

#### State

```typescript
interface SearchState {
  filters: {
    keyword: string;
    location: string;
    skills: string[];
    roleType: string;
    availability: string;
  };
  results: Developer[];
  isLoading: boolean;
  error: string | null;
  pagination: {
    currentPage: number;
    totalPages: number;
  };
}
```

#### API Integration

- The component will use the `useQuery` hook from React Query to fetch data from the `/api/v1/developers` endpoint.
- The `filters` state will be used to construct the query parameters for the API call.
- The `isLoading`, `error`, and `results` states will be managed by React Query.

### 6. Conversation Page (`ConversationPage.tsx`)

#### State

```typescript
interface ConversationState {
  conversations: Conversation[];
  selectedConversation: Conversation | null;
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}
```

#### API Integration

- The component will fetch the list of conversations from the `/api/v1/conversations` endpoint.
- When a conversation is selected, it will fetch the messages for that conversation from the `/api/v1/conversations/:id/messages` endpoint.
- New messages will be sent to the `/api/v1/conversations/:id/messages` endpoint via a `POST` request.
- Real-time updates will be handled using WebSockets.