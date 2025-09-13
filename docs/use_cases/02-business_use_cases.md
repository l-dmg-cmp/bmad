# Business Use Cases

This document outlines the key use cases for the Business user profile.

## 1. Create Company Profile

A new business signs up and creates its company profile.

```mermaid
sequenceDiagram
    participant User
    participant API
    participant UserService
    participant BusinessService
    participant Database

    User->>API: POST /api/v1/businesses (profile data)
    API->>UserService: createUser(userData)
    UserService->>Database: Save User
    Database-->>UserService: User created
    UserService-->>API: User created
    API->>BusinessService: createBusiness(businessData)
    BusinessService->>Database: Save Business profile
    Database-->>BusinessService: Business profile created
    BusinessService-->>API: Business profile created
    API-->>User: 201 Created (profile)
## 2. Update Company Profile

A business updates its company profile information.

```mermaid
sequenceDiagram
    participant User
    participant API
    participant BusinessService
    participant Database

    User->>API: PUT /api/v1/businesses/{id} (updated profile data)
    API->>BusinessService: updateBusiness(id, updatedData)
    BusinessService->>Database: Find Business by ID
    Database-->>BusinessService: Business found
    BusinessService->>Database: Update Business profile
    Database-->>BusinessService: Business profile updated
    BusinessService-->>API: Business profile updated
    API-->>User: 200 OK (updated profile)
```
## 3. View Company Profile

A business views its own company profile.

```mermaid
sequenceDiagram
    participant User
    participant API
    participant BusinessService
    participant Database

    User->>API: GET /api/v1/businesses/{id}
    API->>BusinessService: getBusiness(id)
    BusinessService->>Database: Find Business by ID
    Database-->>BusinessService: Business found
    BusinessService-->>API: Business profile
    API-->>User: 200 OK (profile)
```
## 4. Search for Developers

A business searches for developers to hire.

```mermaid
sequenceDiagram
    participant User
    participant API
    participant DeveloperService
    participant Database

    User->>API: GET /api/v1/developers?specialty=...&availability=...&experience=...
    API->>DeveloperService: searchDevelopers(specialty, availability, experience)
    DeveloperService->>Database: Find Developers matching criteria
    Database-->>DeveloperService: List of developers
    DeveloperService-->>API: List of developers
    API-->>User: 200 OK (list of developers)
```
## 5. Initiate Conversation with Developer

A business starts a conversation with a developer.

```mermaid
sequenceDiagram
    participant User
    participant API
    participant ConversationService
    participant MessageService
    participant Database

    User->>API: POST /api/v1/conversations (developer_id, message_body)
    API->>ConversationService: createConversation(business_id, developer_id)
    ConversationService->>Database: Save Conversation
    Database-->>ConversationService: Conversation created
    ConversationService-->>API: Conversation created
    API->>MessageService: createMessage(conversation_id, sender_id, body)
    MessageService->>Database: Save Message
    Database-->>MessageService: Message created
    MessageService-->>API: Message created
    API-->>User: 201 Created (conversation and message)
```
## 6. View Conversations

A business views its conversations with developers.

```mermaid
sequenceDiagram
    participant User
    participant API
    participant ConversationService
    participant Database

    User->>API: GET /api/v1/conversations
    API->>ConversationService: getConversations(business_id)
    ConversationService->>Database: Find Conversations for Business
    Database-->>ConversationService: List of conversations
    ConversationService-->>API: List of conversations
    API-->>User: 200 OK (list of conversations)
```
## 7. View Notifications

A business views its notifications.

```mermaid
sequenceDiagram
    participant User
    participant API
    participant NotificationService
    participant Database

    User->>API: GET /api/v1/notifications
    API->>NotificationService: getNotifications(business_id)
    NotificationService->>Database: Find Notifications for Business
    Database-->>NotificationService: List of notifications
    NotificationService-->>API: List of notifications
    API-->>User: 200 OK (list of notifications)
```
## 8. Receive Notification

A business receives a notification about a new message or applicant.

```mermaid
sequenceDiagram
    participant System
    participant NotificationService
    participant WebSocket
    participant User

    System->>NotificationService: Trigger notification (e.g., new message)
    NotificationService->>WebSocket: Push notification to user
    WebSocket->>User: Display notification
```