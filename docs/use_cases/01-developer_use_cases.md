# Developer Use Cases

This document outlines the key use cases for the Developer user profile.

## 1. Create Profile

A new developer signs up and creates their profile.

```mermaid
sequenceDiagram
    participant User
    participant API
    participant UserService
    participant DeveloperService
    participant Database

    User->>API: POST /api/v1/developers (profile data)
    API->>UserService: createUser(userData)
    UserService->>Database: Save User
    Database-->>UserService: User created
    UserService-->>API: User created
    API->>DeveloperService: createDeveloper(developerData)
    DeveloperService->>Database: Save Developer profile
    Database-->>DeveloperService: Developer profile created
    DeveloperService-->>API: Developer profile created
    API-->>User: 201 Created (profile)
## 2. Update Profile

A developer updates their profile information.

```mermaid
sequenceDiagram
    participant User
    participant API
    participant DeveloperService
    participant Database

    User->>API: PUT /api/v1/developers/{id} (updated profile data)
    API->>DeveloperService: updateDeveloper(id, updatedData)
    DeveloperService->>Database: Find Developer by ID
    Database-->>DeveloperService: Developer found
    DeveloperService->>Database: Update Developer profile
    Database-->>DeveloperService: Developer profile updated
    DeveloperService-->>API: Developer profile updated
    API-->>User: 200 OK (updated profile)
```
## 3. View Profile

A developer views their own profile.

```mermaid
sequenceDiagram
    participant User
    participant API
    participant DeveloperService
    participant Database

    User->>API: GET /api/v1/developers/{id}
    API->>DeveloperService: getDeveloper(id)
    DeveloperService->>Database: Find Developer by ID
    Database-->>DeveloperService: Developer found
    DeveloperService-->>API: Developer profile
    API-->>User: 200 OK (profile)
```
## 4. Search for Businesses

A developer searches for businesses to connect with.

```mermaid
sequenceDiagram
    participant User
    participant API
    participant BusinessService
    participant Database

    User->>API: GET /api/v1/businesses?company_size=...&industry=...&location=...
    API->>BusinessService: searchBusinesses(company_size, industry, location)
    BusinessService->>Database: Find Businesses matching criteria
    Database-->>BusinessService: List of businesses
    BusinessService-->>API: List of businesses
    API-->>User: 200 OK (list of businesses)
```
## 5. Send Message to Business

A developer initiates a conversation with a business.

```mermaid
sequenceDiagram
    participant User
    participant API
    participant ConversationService
    participant MessageService
    participant Database

    User->>API: POST /api/v1/conversations (business_id, message_body)
    API->>ConversationService: createConversation(developer_id, business_id)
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

A developer views their conversations with businesses.

```mermaid
sequenceDiagram
    participant User
    participant API
    participant ConversationService
    participant Database

    User->>API: GET /api/v1/conversations
    API->>ConversationService: getConversations(developer_id)
    ConversationService->>Database: Find Conversations for Developer
    Database-->>ConversationService: List of conversations
    ConversationService-->>API: List of conversations
    API-->>User: 200 OK (list of conversations)
```
## 7. View Notifications

A developer views their notifications.

```mermaid
sequenceDiagram
    participant User
    participant API
    participant NotificationService
    participant Database

    User->>API: GET /api/v1/notifications
    API->>NotificationService: getNotifications(developer_id)
    NotificationService->>Database: Find Notifications for Developer
    Database-->>NotificationService: List of notifications
    NotificationService-->>API: List of notifications
    API-->>User: 200 OK (list of notifications)
```
## 8. Receive Notification

A developer receives a notification about a new message or opportunity.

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