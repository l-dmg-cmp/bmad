# API Endpoints Documentation
## RailsDevs Migration to Java Spring Boot + React

### Overview

This document provides a comprehensive mapping of all API endpoints, controllers, and routes in the RailsDevs application. This documentation is critical for ensuring 100% feature parity during migration to Spring Boot REST APIs.

### Route Structure Analysis

The application uses Rails' nested routing with locale support and follows RESTful conventions with some custom routes for specific business logic.

#### Base Route Pattern
```
scope "(:locale)", locale: /#{I18n.available_locales.join("|")}/ do
  # All routes are locale-aware
end
```

**Supported Locales**: `en`, `fr`, `es`, `zh-TW`, `zh-CN`, `pt-BR`

## Authentication & User Management

### Devise Authentication Routes
**Base Path**: `/users` (with locale prefix)

| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| GET | `/users/sign_in` | `devise/sessions#new` | Login form |
| POST | `/users/sign_in` | `devise/sessions#create` | Process login |
| DELETE | `/users/sign_out` | `devise/sessions#destroy` | Logout |
| GET | `/users/sign_up` | `users#new` | Registration form |
| POST | `/users` | `users#create` | Process registration |
| GET | `/users/password/new` | `devise/passwords#new` | Forgot password |
| POST | `/users/password` | `devise/passwords#create` | Send reset email |
| GET | `/users/password/edit` | `devise/passwords#edit` | Reset password form |
| PATCH | `/users/password` | `devise/passwords#update` | Process password reset |
| GET | `/users/confirmation/new` | `devise/confirmations#new` | Resend confirmation |
| POST | `/users/confirmation` | `devise/confirmations#create` | Send confirmation |
| GET | `/users/confirmation` | `devise/confirmations#show` | Confirm account |

**Spring Boot Mapping Strategy:**
```java
@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {
    @PostMapping("/login")
    @PostMapping("/register") 
    @PostMapping("/logout")
    @PostMapping("/forgot-password")
    @PostMapping("/reset-password")
    @PostMapping("/confirm-account")
}
```

### API Authentication (Mobile Apps)

| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| POST | `/api/v1/auth` | `api/v1/auths#create` | API login (returns token) |
| DELETE | `/api/v1/auth` | `api/v1/auths#destroy` | API logout |
| POST | `/api/v1/notification_tokens` | `api/v1/notification_tokens#create` | Register push token |

**Request/Response Examples:**

**Login Request:**
```json
POST /api/v1/auth
{
  "email": "developer@example.com",
  "password": "password"
}
```

**Login Response:**
```json
{
  "token": "abc123def456",
  "id": 123
}
```

## Core Application Routes

### Home & Static Pages

| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| GET | `/` | `home#show` | Homepage with featured developers |
| GET | `/about` | `about#show` | About page |
| GET | `/conduct` | `conducts#show` | Code of conduct |
| GET | `/pricing` | `pricing#show` | Pricing information |
| GET | `/hired` | `hired#show` | Success stories |

**Key Data Requirements:**
- Homepage: Latest 10 actively looking developers
- Pricing: Subscription plan information
- About: Static content with testimonials

### Developer Management

#### Developer Profile Routes
**Base Path**: `/developers`

| Method | Path | Controller#Action | Description | Auth Required |
|--------|------|-------------------|-------------|---------------|
| GET | `/developers` | `developers#index` | Search/browse developers | No |
| GET | `/developers/new` | `developers#new` | Create developer profile | Yes |
| POST | `/developers` | `developers#create` | Save developer profile | Yes |
| GET | `/developers/:id` | `developers#show` | View developer profile | Policy-based |
| GET | `/developers/:id/edit` | `developers#edit` | Edit developer profile | Yes (owner) |
| PATCH | `/developers/:id` | `developers#update` | Update developer profile | Yes (owner) |

**Special Developer Routes:**

| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| GET | `/developers/:id/:key` | `developers#show` | Public profile with key |
| GET | `/developers/:id/public_profiles/new` | `public_profiles#new` | Generate public URL |

#### Developer Search Parameters
```ruby
# Query parameters for /developers
{
  search_query: String,           # Full-text search
  specialty_ids: Array[Integer],  # Filter by specialties
  role_levels: Array[String],     # junior, mid, senior, principal, c_level
  role_types: Array[String],      # part_time_contract, full_time_contract, full_time_employment
  countries: Array[String],       # Country filter
  utc_offsets: Array[Integer],    # Timezone filter
  include_not_interested: Boolean, # Include unavailable developers
  sort: String,                   # newest, updated, featured
  page: Integer                   # Pagination
}
```

**Spring Boot Implementation:**
```java
@RestController
@RequestMapping("/api/v1/developers")
public class DeveloperController {
    
    @GetMapping
    public Page<DeveloperDTO> searchDevelopers(
        @RequestParam(required = false) String searchQuery,
        @RequestParam(required = false) List<Long> specialtyIds,
        @RequestParam(required = false) List<String> roleTypes,
        @RequestParam(required = false) List<String> roleTypes,
        @RequestParam(required = false) List<String> countries,
        @RequestParam(required = false) List<Integer> utcOffsets,
        @RequestParam(defaultValue = "false") Boolean includeNotInterested,
        @RequestParam(defaultValue = "newest") String sort,
        Pageable pageable
    ) { /* implementation */ }
}
```

#### Developer Nested Resources

**Celebration Package Requests:**
| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| GET | `/developers/:developer_id/celebration_package_requests/new` | `developers/celebration_package_requests#new` | Request celebration package |
| POST | `/developers/:developer_id/celebration_package_requests` | `developers/celebration_package_requests#create` | Submit request |

### Business Management

#### Business Profile Routes
**Base Path**: `/businesses`

| Method | Path | Controller#Action | Description | Auth Required |
|--------|------|-------------------|-------------|---------------|
| GET | `/businesses/new` | `businesses#new` | Create business profile | Yes |
| POST | `/businesses` | `businesses#create` | Save business profile | Yes |
| GET | `/businesses/:id` | `businesses#show` | View business profile | Policy-based |
| GET | `/businesses/:id/edit` | `businesses#edit` | Edit business profile | Yes (owner) |
| PATCH | `/businesses/:id` | `businesses#update` | Update business profile | Yes (owner) |

#### Business Nested Resources

**Hiring Invoice Requests:**
| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| GET | `/businesses/:business_id/hiring_invoice_requests/new` | `businesses/hiring_invoice_requests#new` | Request hiring invoice |
| POST | `/businesses/:business_id/hiring_invoice_requests` | `businesses/hiring_invoice_requests#create` | Submit request
 |

## Communication System

### Conversation Management

| Method | Path | Controller#Action | Description | Auth Required |
|--------|------|-------------------|-------------|---------------|
| GET | `/conversations` | `conversations#index` | List user's conversations | Yes |
| GET | `/conversations/:id` | `conversations#show` | View conversation with messages | Yes (participant) |

#### Conversation Nested Resources

**Messages:**
| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| POST | `/conversations/:conversation_id/messages` | `messages#create` | Send message in conversation |

**Blocking:**
| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| GET | `/conversations/:conversation_id/blocks/new` | `blocks#new` | Block conversation form |
| POST | `/conversations/:conversation_id/blocks` | `blocks#create` | Block conversation |

### Cold Messages (Initial Contact)

| Method | Path | Controller#Action | Description | Requirements |
|--------|------|-------------------|-------------|--------------|
| GET | `/developers/:developer_id/messages/new` | `cold_messages#new` | Cold message form | Active subscription + signed agreement |
| POST | `/developers/:developer_id/messages` | `cold_messages#create` | Send cold message | Active subscription + signed agreement |

**Cold Message Requirements:**
- Business must have active subscription
- Must have signed hiring agreement
- Hiring fee agreement checkbox required
- Creates new conversation if none exists

**Request Example:**
```json
POST /developers/123/messages
{
  "message": {
    "body": "Hi, I'd like to discuss a Rails opportunity...",
    "hiring_fee_agreement": true
  }
}
```

## Notification System

### Notification Management

| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| GET | `/notifications` | `notifications#index` | List user notifications |
| GET | `/notifications/:id` | `notifications#show` | View specific notification |
| GET | `/notifications/read` | `read_notifications#index` | List read notifications |
| POST | `/notifications/read` | `read_notifications#create` | Mark notifications as read |

**Notification Types:**
- New message received
- Developer profile viewed
- Subscription expiring
- Profile completion reminders
- Product announcements

## Payment & Subscription System

### Stripe Integration

| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| POST | `/stripe/checkout` | `stripe/checkout#create` | Create Stripe checkout session |
| GET | `/stripe/portal` | `stripe/portal#show` | Redirect to Stripe customer portal |

**Checkout Request:**
```json
POST /stripe/checkout
{
  "price_id": "price_1234567890",
  "success_url": "https://railsdevs.com/success",
  "cancel_url": "https://railsdevs.com/cancel"
}
```

### Hiring Agreements

| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| GET | `/hiring_agreement/terms` | `hiring_agreements/terms#show` | View current agreement |
| GET | `/hiring_agreement/signature/new` | `hiring_agreements/signatures#new` | Sign agreement form |
| POST | `/hiring_agreement/signature` | `hiring_agreements/signatures#create` | Submit signature |

**Signature Request:**
```json
POST /hiring_agreement/signature
{
  "full_name": "John Doe",
  "ip_address": "192.168.1.1"  // Auto-captured
}
```

## Administrative Routes

### Admin Panel
**Base Path**: `/admin` (requires admin role)

#### User Management
| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| GET | `/admin/users` | `admin/users#index` | List all users |
| POST | `/admin/impersonate` | `admin/impersonate#create` | Impersonate user |
| DELETE | `/admin/impersonate` | `admin/impersonate#destroy` | Stop impersonating |

#### Developer Management
| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| GET | `/admin/developers/:developer_id/conversations` | `admin/developer_conversations#index` | View developer's conversations |
| POST | `/admin/developers/:developer_id/features` | `admin/features#create` | Feature developer profile |
| POST | `/admin/developers/:developer_id/source_contributors` | `admin/developers/source_contributors#create` | Mark as source contributor |
| DELETE | `/admin/developers/:developer_id/source_contributors` | `admin/developers/source_contributors#destroy` | Remove source contributor |
| POST | `/admin/developers/:developer_id/invisiblizes` | `admin/developers/invisiblizes#create` | Make developer invisible |

#### Business Management
| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| GET | `/admin/businesses/:business_id/conversations` | `admin/business_conversations#index` | View business conversations |
| POST | `/admin/businesses/:business_id/invisiblizes` | `admin/businesses/invisiblizes#create` | Make business invisible |
| GET | `/admin/businesses/hiring_invoice_requests` | `admin/businesses/hiring_invoice_requests#index` | List hiring invoice requests |
| GET | `/admin/businesses/hiring_invoice_requests/:id` | `admin/businesses/hiring_invoice_requests#show` | View hiring invoice request |

#### Content Management
| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| GET | `/admin/specialties` | `admin/specialties#index` | Manage specialties |
| POST | `/admin/specialties` | `admin/specialties#create` | Create specialty |
| PATCH | `/admin/specialties/:id` | `admin/specialties#update` | Update specialty |
| GET | `/admin/conversations` | `admin/conversations#index` | Monitor conversations |
| GET | `/admin/conversations/blocks` | `admin/conversations/blocks#index` | View blocked conversations |

#### Financial Management
| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| GET | `/admin/transactions` | `admin/transactions#index` | List transactions |
| POST | `/admin/transactions` | `admin/transactions#create` | Create transaction |
| PATCH | `/admin/transactions/:id` | `admin/transactions#update` | Update transaction |

#### Hiring Agreements Management
| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| GET | `/admin/hiring_agreements/terms` | `admin/hiring_agreements/terms#index` | List agreement versions |
| POST | `/admin/hiring_agreements/terms` | `admin/hiring_agreements/terms#create` | Create new agreement |
| GET | `/admin/hiring_agreements/terms/:id/edit` | `admin/hiring_agreements/terms#edit` | Edit agreement |
| PATCH | `/admin/hiring_agreements/terms/:id` | `admin/hiring_agreements/terms#update` | Update agreement |
| POST | `/admin/hiring_agreements/terms/:id/activation` | `admin/hiring_agreements/terms/activation#create` | Activate agreement |
| DELETE | `/admin/hiring_agreements/terms/:id/activation` | `admin/hiring_agreements/terms/activation#destroy` | Deactivate agreement |

#### Analytics & Referrals
| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| GET | `/admin/referrals` | `admin/referrals#index` | View referral statistics |
| GET | `/admin/users/:user_id/referrals` | `admin/users/referrals#index` | View user's referrals |

## Analytics & Tracking

### Event Tracking
| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| GET
 | `/analytics/events/:goal` | `analytics/events#show` | Track conversion events |

**Event Tracking Examples:**
- `added_developer_profile` - Developer creates profile
- `added_business_profile` - Business creates profile
- `sent_cold_message` - Business contacts developer
- `subscription_created` - New subscription

## Open Startup Routes

### Public Metrics
| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| GET | `/open` | `open_startup/dashboard#show` | Open startup dashboard |
| GET | `/open/revenue` | `open_startup/revenue#index` | Revenue transparency |
| GET | `/open/expenses` | `open_startup/expenses#index` | Expense transparency |
| GET | `/open/contributions` | `open_startup/contributions#index` | Community contributions |

## Affiliate System

| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| GET | `/affiliates` | `affiliates/registrations#index` | Affiliate program info |
| GET | `/affiliates/new` | `affiliates/registrations#new` | Affiliate registration |
| POST | `/affiliates` | `affiliates/registrations#create` | Create affiliate account |

## Utility Routes

### Role Selection
| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| GET | `/role/new` | `roles#new` | Choose developer or business role |

### Recommendations
| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| GET | `/recommended_sorting` | `recommended_sortings#show` | Recommended search sorting |

### SEO & Technical
| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| GET | `/robots.:format` | `robots#index` | Robots.txt for SEO |
| GET | `/sitemap.xml.gz` | Redirect to S3 | Sitemap redirect |

## Mobile App Routes

### Turbo Native Support
| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| GET | `/turbo/ios/path_configuration` | `turbo/ios/path_configuration#show` | iOS app path config |

## Webhook Endpoints

### External Service Webhooks
| Method | Path | Controller#Action | Description |
|--------|------|-------------------|-------------|
| POST | `/webhooks/postmark` | `webhooks/postmark#create` | Postmark email webhooks |
| POST | `/webhooks/revenuecat` | `webhooks/revenue_cat#create` | RevenueCat subscription webhooks |

**Webhook Security:**
- Postmark: Webhook signature verification
- RevenueCat: Webhook signature verification
- Stripe: Handled by Pay gem webhook endpoints

## Error Handling & Policies

### Authorization Policies

**Developer Profile Access:**
```ruby
# Can view if:
# - Profile is public and visible
# - User owns the profile
# - User is admin
# - Public key provided and matches
```

**Business Profile Access:**
```ruby
# Can view if:
# - User owns the profile
# - User is admin
```

**Conversation Access:**
```ruby
# Can access if:
# - User is participant (developer or business)
# - User is admin
# - Conversation is not blocked
```

**Message Creation:**
```ruby
# Can create if:
# - User is conversation participant
# - Business has active subscription (for new messages)
# - Conversation is not blocked
```

### Error Responses

**Common HTTP Status Codes:**
- `200` - Success
- `201` - Created
- `302` - Redirect (common in Rails)
- `401` - Unauthorized (not logged in)
- `403` - Forbidden (not authorized)
- `404` - Not Found
- `422` - Unprocessable Entity (validation errors)
- `500` - Internal Server Error

**Error Response Format:**
```json
{
  "error": "Unauthorized access",
  "details": {
    "field": ["validation error message"]
  }
}
```

## Spring Boot Migration Strategy

### REST API Design Principles

#### URL Structure
```
/api/v1/developers          # Developer resources
/api/v1/businesses          # Business resources
/api/v1/conversations       # Conversation resources
/api/v1/messages            # Message resources
/api/v1/notifications       # Notification resources
/api/v1/admin/*             # Admin endpoints
```

#### HTTP Methods Mapping
- `GET` → Retrieve resources
- `POST` → Create resources
- `PUT/PATCH` → Update resources
- `DELETE` → Delete resources

#### Response Format Standardization
```json
{
  "data": { /* resource data */ },
  "meta": {
    "pagination": {
      "page": 1,
      "perPage": 20,
      "total": 100,
      "totalPages": 5
    }
  },
  "links": {
    "self": "/api/v1/developers?page=1",
    "next": "/api/v1/developers?page=2",
    "prev": null
  }
}
```

### Authentication Strategy

#### JWT Token Implementation
```java
@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {
    
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        // Validate credentials
        // Generate JWT token
        // Return token and user info
    }
    
    @PostMapping("/refresh")
    public ResponseEntity<AuthResponse> refresh(@RequestBody RefreshRequest request) {
        // Validate refresh token
        // Generate new access token
    }
}
```

#### Security Configuration
```java
@Configuration
@EnableWebSecurity
public class SecurityConfig {
    
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        return http
            .csrf().disable()
            .sessionManagement().sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/v1/auth/**").permitAll()
                .requestMatchers("/api/v1/admin/**").hasRole("ADMIN")
                .anyRequest().authenticated()
            )
            .oauth2ResourceServer().jwt()
            .and().build();
    }
}
```

### Pagination Implementation

#### Spring Data Pageable
```java
@GetMapping("/developers")
public ResponseEntity<Page<DeveloperDTO>> getDevelopers(
    @RequestParam(required = false) String search,
    @PageableDefault(size = 20, sort = "createdAt", direction = Sort.Direction.DESC) 
    Pageable pageable
) {
    Page<Developer> developers = developerService.searchDevelopers(search, pageable);
    return ResponseEntity.ok(developers.map(DeveloperMapper::toDTO));
}
```

### File Upload Handling

#### Multipart File Upload
```java
@PostMapping("/developers/{id}/avatar")
public ResponseEntity<FileUploadResponse> uploadAvatar(
    @PathVariable Long id,
    @RequestParam("file") MultipartFile file
) {
    // Validate file type and size
    // Store in cloud storage (AWS S3)
    // Update developer record
    return ResponseEntity.ok(response);
}
```

### Real-time Features Migration

#### WebSocket for Real-time Messages
```java
@Controller
public class MessageController {
    
    @MessageMapping("/conversations/{conversationId}/messages")
    @SendTo("/topic/conversations/{conversationId}")
    public MessageDTO sendMessage(
        @DestinationVariable Long conversationId,
        @Payload MessageRequest request,
        Principal principal
    ) {
        // Validate user can send message
        // Save message
        // Return message for broadcast
    }
}
```

### Background Job Processing

#### Spring @Async for Background Tasks
```java
@Service
public class NotificationService {
@Async
    public void sendEmailNotification(User user, String subject, String body) {
        // Send email via external service
    }
    
    @Async
    public void sendPushNotification(User user, String message) {
        // Send push notification to mobile devices
    }
}
```

### Search Implementation

#### Elasticsearch Integration (Recommended)
```java
@Document(indexName = "developers")
public class DeveloperSearchDocument {
    @Id
    private Long id;
    
    @Field(type = FieldType.Text, analyzer = "standard")
    private String name;
    
    @Field(type = FieldType.Text, analyzer = "standard")
    private String bio;
    
    @Field(type = FieldType.Text, analyzer = "standard")
    private String hero;
    
    @Field(type = FieldType.Keyword)
    private List<String> specialties;
    
    @Field(type = FieldType.Keyword)
    private String country;
    
    @Field(type = FieldType.Integer)
    private Integer utcOffset;
}

@Repository
public interface DeveloperSearchRepository extends ElasticsearchRepository<DeveloperSearchDocument, Long> {
    
    @Query("{\"bool\":{\"must\":[{\"multi_match\":{\"query\":\"?0\",\"fields\":[\"name\",\"bio\",\"hero\"]}}]}}")
    Page<DeveloperSearchDocument> findBySearchQuery(String query, Pageable pageable);
}
```

## Critical Migration Requirements

### API Compatibility Matrix

| Feature | Rails Implementation | Spring Boot Requirement | Priority |
|---------|---------------------|-------------------------|----------|
| Authentication | Devise + API tokens | JWT + Spring Security | High |
| Search | pg_search | Elasticsearch/Solr | High |
| File Upload | Active Storage | Cloud Storage + JPA | High |
| Real-time | Turbo Streams | WebSocket/SSE | High |
| Background Jobs | Sidekiq | @Async/Message Queue | High |
| Payments | Stripe + Pay gem | Stripe Java SDK | High |
| Email | Action Mailer | Spring Mail | Medium |
| Notifications | Noticed gem | Custom implementation | Medium |
| Admin Panel | Rails Admin | Custom React Admin | Medium |
| Internationalization | Rails i18n | Spring MessageSource | Low |

### Data Transfer Objects (DTOs)

#### Developer DTO Structure
```java
public class DeveloperDTO {
    private Long id;
    private String name;
    private String hero;
    private String bio;
    private String website;
    private String github;
    private String linkedin;
    private String twitter;
    private SearchStatus searchStatus;
    private Integer preferredMinSalary;
    private Integer preferredMaxSalary;
    private String schedulingLink;
    private LocationDTO location;
    private List<SpecialtyDTO> specialties;
    private RoleLevelDTO roleLevel;
    private RoleTypeDTO roleType;
    private String avatarUrl;
    private String coverImageUrl;
    private Boolean featured;
    private LocalDateTime featuredAt;
    private Integer responseRate;
    private Integer searchScore;
    private String publicProfileKey;
    // getters and setters
}
```

#### Business DTO Structure
```java
public class BusinessDTO {
    private Long id;
    private String contactName;
    private String company;
    private String bio;
    private String website;
    private String contactRole;
    private DeveloperNotificationFrequency developerNotifications;
    private String avatarUrl;
    private Boolean invisible;
    // getters and setters
}
```

#### Conversation DTO Structure
```java
public class ConversationDTO {
    private Long id;
    private DeveloperDTO developer;
    private BusinessDTO business;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime developerBlockedAt;
    private LocalDateTime businessBlockedAt;
    private List<MessageDTO> messages;
    private Boolean hasUnreadMessages;
    private MessageDTO latestMessage;
    // getters and setters
}
```

### Validation Requirements

#### Developer Profile Validation
```java
public class CreateDeveloperRequest {
    @NotBlank(message = "Name is required")
    @Size(max = 255, message = "Name must be less than 255 characters")
    private String name;
    
    @NotBlank(message = "Hero text is required")
    @Size(max = 255, message = "Hero must be less than 255 characters")
    private String hero;
    
    @NotBlank(message = "Bio is required")
    private String bio;
    
    @Email(message = "Invalid email format")
    private String email;
    
    @URL(message = "Invalid website URL")
    private String website;
    
    @Valid
    private LocationRequest location;
    
    @Valid
    private RoleLevelRequest roleLevel;
    
    @Valid
    private RoleTypeRequest roleType;
    
    @NotEmpty(message = "At least one specialty is required")
    private List<Long> specialtyIds;
}
```

### Security Considerations

#### Rate Limiting
```java
@RestController
@RateLimiter(name = "api", fallbackMethod = "rateLimitFallback")
public class DeveloperController {
    
    @GetMapping("/developers")
    @RateLimiter(name = "search", fallbackMethod = "searchRateLimitFallback")
    public ResponseEntity<Page<DeveloperDTO>> searchDevelopers(/* params */) {
        // implementation
    }
    
    public ResponseEntity<String> rateLimitFallback(Exception ex) {
        return ResponseEntity.status(429).body("Too many requests");
    }
}
```

#### Input Sanitization
```java
@Component
public class InputSanitizer {
    
    public String sanitizeHtml(String input) {
        return Jsoup.clean(input, Whitelist.basicWithImages());
    }
    
    public String sanitizeSearchQuery(String query) {
        // Remove SQL injection attempts
        // Remove XSS attempts
        return query.replaceAll("[<>\"']", "");
    }
}
```

### Performance Optimization

#### Caching Strategy
```java
@Service
public class DeveloperService {
    
    @Cacheable(value = "developers", key = "#id")
    public DeveloperDTO getDeveloper(Long id) {
        // Database query
    }
    
    @Cacheable(value = "developer-search", key = "#searchParams.hashCode()")
    public Page<DeveloperDTO> searchDevelopers(SearchParams searchParams, Pageable pageable) {
        // Search implementation
    }
    
    @CacheEvict(value = "developers", key = "#developer.id")
    public DeveloperDTO updateDeveloper(DeveloperDTO developer) {
        // Update implementation
    }
}
```

#### Database Query Optimization
```java
@Repository
public interface DeveloperRepository extends JpaRepository<Developer, Long> {
    
    @Query("SELECT d FROM Developer d " +
           "LEFT JOIN FETCH d.location " +
           "LEFT JOIN FETCH d.specialties " +
           "LEFT JOIN FETCH d.roleLevel " +
           "LEFT JOIN FETCH d.roleType " +
           "WHERE d.searchStatus IN :statuses")
    Page<Developer> findVisibleDevelopersWithAssociations(
        @Param("statuses") List<SearchStatus> statuses, 
        Pageable pageable
    );
}
```

---

**Next Steps**: Proceed to detailed personas and use cases documentation to ensure complete understanding of user journeys and business workflows for accurate migration planning.