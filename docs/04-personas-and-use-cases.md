# Personas and Use Cases Documentation
## RailsDevs Migration to Java Spring Boot + React

### Overview

This document provides comprehensive personas and detailed use cases for the RailsDevs platform. Understanding these user journeys is critical for ensuring 100% functionality preservation during migration to Spring Boot + React.

## Primary Personas

### 1. Sarah - The Experienced Rails Developer

**Demographics:**
- Age: 32
- Location: Portland, Oregon (UTC-8)
- Experience: 8 years Rails development
- Current Status: Freelancing, looking for full-time remote opportunities

**Technical Profile:**
- **Specialties**: Ruby on Rails, PostgreSQL, React, Docker, AWS
- **Role Level**: Senior
- **Role Types**: Full-time employment, Full-time contract
- **Salary Expectations**: $120,000 - $150,000 annually
- **Availability**: Actively looking

**Goals:**
- Find a stable, well-paying remote position
- Work with modern Rails applications
- Join a team that values work-life balance
- Showcase her expertise to attract quality opportunities

**Pain Points:**
- Tired of low-quality job postings on traditional job boards
- Wants to be discovered rather than constantly applying
- Needs to filter out non-remote opportunities
- Concerned about companies that don't understand Rails expertise value

**Platform Usage Patterns:**
- Logs in 2-3 times per week to check messages
- Updates profile monthly with new projects
- Responds to messages within 24 hours
- Shares public profile on social media

### 2. Marcus - The Junior Developer

**Demographics:**
- Age: 24
- Location: Austin, Texas (UTC-6)
- Experience: 1.5 years Rails development
- Current Status: Employed but seeking growth opportunities

**Technical Profile:**
- **Specialties**: Ruby on Rails, JavaScript, Git, HTML/CSS
- **Role Level**: Junior, Mid (aspirational)
- **Role Types**: Full-time employment, Part-time contract
- **Salary Expectations**: $60,000 - $80,000 annually
- **Availability**: Open to opportunities

**Goals:**
- Find a mentor-friendly environment
- Gain experience with larger Rails applications
- Increase salary and responsibility level
- Learn from senior developers

**Pain Points:**
- Limited experience makes him less attractive to employers
- Uncertain about market rate for his skills
- Needs guidance on career progression
- Worried about imposter syndrome

**Platform Usage Patterns:**
- Checks platform daily for new opportunities
- Frequently updates profile to add new skills
- Responds to messages immediately
- Seeks advice from more experienced developers

### 3. Jennifer - The Startup CTO

**Demographics:**
- Age: 38
- Location: San Francisco, California (UTC-8)
- Company Size: 15 employees, Series A startup
- Budget: $150,000 - $200,000 for senior Rails developer

**Business Profile:**
- **Company**: FinTech startup using Rails API + React frontend
- **Role**: CTO looking for senior Rails developer
- **Timeline**: Need to hire within 6 weeks
- **Team**: Distributed team, fully remote

**Goals:**
- Find experienced Rails developer who can work independently
- Someone who understands startup pace and culture
- Developer with API design and scaling experience
- Cultural fit for small, collaborative team

**Pain Points:**
- Traditional recruiting is expensive and time-consuming
- Need to evaluate technical skills quickly
- Competing with larger companies for talent
- Limited time for extensive interview processes

**Platform Usage Patterns:**
- Searches developers 2-3 times per week
- Subscribes to premium plan for unlimited messaging
- Sends personalized messages highlighting company culture
- Tracks response rates and follows up appropriately

### 4. David - The Enterprise Hiring Manager

**Demographics:**
- Age: 45
- Location: New York, New York (UTC-5)
- Company Size: 5,000+ employees, Fortune 500
- Budget: $130,000 - $180,000 for Rails developer

**Business Profile:**
- **Company**: Large financial services company
- **Role**: Engineering Manager for Rails modernization project
- **Timeline**: Flexible, looking for best candidates
- **Team**: Hybrid work model, some remote flexibility

**Goals:**
- Find Rails developers to modernize legacy systems
- Build long-term team for ongoing Rails projects
- Ensure candidates can work in enterprise environment
- Balance technical skills with soft skills

**Pain Points:**
- Company bureaucracy slows hiring process
- Competing with startups offering higher flexibility
- Need developers comfortable with enterprise constraints
- Large candidate pool makes selection difficult

**Platform Usage Patterns:**
- Searches extensively using multiple filters
- Takes time to review profiles thoroughly
- Sends formal, detailed messages about opportunities
- Manages multiple conversations simultaneously

### 5. Alex - The Consulting Agency Owner

**Demographics:**
- Age: 35
- Location: London, UK (UTC+0)
- Company Size: 8 consultants
- Budget: Variable project-based rates

**Business Profile:**
- **Company**: Rails consulting agency
- **Role**: Owner looking for contractors and potential hires
- **Timeline**: Ongoing need for different skill levels
- **Projects**: Mix of client work, varying complexity

**Goals:**
- Build network of reliable Rails contractors
- Find developers for specific client projects
- Identify potential full-time hires
- Maintain relationships for future opportunities

**Pain Points:**
- Project-based work requires quick team scaling
- Need developers with diverse skill sets
- Balancing multiple client requirements
- Building trust with remote contractors

**Platform Usage Patterns:**
- Searches for developers with specific specialties
- Maintains ongoing conversations with multiple developers
- Sends project-specific inquiries
- Builds long-term relationships beyond single projects

## Detailed Use Cases

### Use Case 1: Developer Profile Creation and Optimization

**Primary Actor**: Sarah (Experienced Developer)
**Goal**: Create compelling profile to attract quality opportunities

**Preconditions**:
- User has registered account and confirmed email
- User has chosen "Developer" role

**Main Success Scenario**:
1. Sarah navigates to developer profile creation
2. System presents profile form with required fields
3. Sarah enters basic information:
   - Name: "Sarah Johnson"
   - Hero text: "Senior Rails Developer specializing in API design and scaling"
   - Bio: Detailed description of experience and achievements
   - Website: Personal portfolio URL
4. Sarah adds social media profiles:
   - GitHub: Link to repositories
   - LinkedIn: Professional profile
   - Twitter: Technical content sharing
5. Sarah uploads professional avatar and cover image
6. System validates image formats and sizes
7. Sarah sets location information:
   - City: Portland
   - State: Oregon
   - Country: United States
8. System geocodes location and sets timezone (UTC-8)
9. Sarah selects specialties:
   - Ruby on Rails
   - PostgreSQL
   - React
   - Docker
   - AWS
10. Sarah configures role preferences:
    - Role Level: Senior
    - Role Types: Full-time employment, Full-time contract
    - Salary Range: $120,000 - $150,000
11. Sarah sets availability status: "Actively looking"
12. Sarah adds scheduling link for easy interview coordination
13. System validates all required fields are complete
14. Sarah submits profile
15. System saves profile and sends confirmation
16. System generates unique public profile URL
17. Sarah receives welcome email with profile tips

**Alternative Flows**:
- **2a**: Required fields missing
  - System highlights missing fields
  - User completes missing information
  - Continue from step 13
- **6a**: Image upload fails
  - System shows error message with format requirements
  - User uploads compliant image
  - Continue from step 7
- **8a**: Location geocoding fails
  - System requests manual timezone selection
  - User selects timezone from dropdown
  - Continue from step 9

**Postconditions**:
- Developer profile is created and visible in search
- Profile completion tracking shows 100%
- Developer receives notification preferences setup
- Public profile URL is available for sharing

**Business Rules**:
- All required fields must be completed before profile is searchable
- Profile images must be under 10MB and in supported formats
- Location must be geocodeable for timezone calculation
- At least one specialty must be selected
- At least one role level and type must be selected

### Use Case 2: Business Subscription and Developer Search

**
Primary Actor**: Jennifer (Startup CTO)
**Goal**: Find and contact a senior Rails developer

**Preconditions**:
- User has registered account and confirmed email
- User has chosen "Business" role
- Business profile has been created

**Main Success Scenario**:
1. Jennifer navigates to developer search page
2. System displays search filters and developer listings
3. Jennifer sees paywall for search results (first few results visible)
4. Jennifer clicks "Subscribe" to access full search
5. System redirects to pricing page
6. Jennifer selects "Full-time" subscription plan
7. System redirects to Stripe checkout
8. Jennifer enters payment information and subscribes
9. Stripe webhook confirms successful payment
10. System activates business subscription
11. Jennifer is redirected back to developer search page
12. Jennifer applies search filters:
    - Role Level: Senior
    - Role Types: Full-time employment
    - Specialties: Ruby on Rails, API design, PostgreSQL
    - Location: Remote (any country)
13. System displays filtered list of developers
14. Jennifer finds Sarah's profile and clicks to view
15. System displays Sarah's full profile
16. Jennifer clicks "Contact Sarah"
17. System checks for active subscription and signed hiring agreement
18. Jennifer has not signed hiring agreement, so system redirects to signature page
19. Jennifer signs hiring agreement
20. System redirects back to cold message form
21. Jennifer writes personalized message to Sarah
22. Jennifer checks hiring fee agreement checkbox
23. Jennifer sends message
24. System creates new conversation and sends message
25. Sarah receives email and in-app notification
26. Jennifer's conversation list shows new message thread

**Alternative Flows**:
- **4a**: User already has active subscription
  - System skips to step 12
- **18a**: Hiring agreement already signed
  - System skips to step 20
- **23a**: Message validation fails (empty body)
  - System shows error message
  - User corrects message and resubmits
  - Continue from step 23

**Postconditions**:
- Business has active subscription
- Conversation is initiated with developer
- Developer is notified of new message
- Business can continue messaging from conversation page

**Business Rules**:
- Non-subscribers can only see limited search results
- Active subscription required to send messages
- Signed hiring agreement required to send messages
- Hiring fee agreement checkbox required for first message

### Use Case 3: Conversation and Message Handling

**Primary Actors**: Sarah (Developer), Jennifer (Business)
**Goal**: Communicate effectively to discuss job opportunity

**Preconditions**:
- Conversation has been initiated by Jennifer
- Sarah has received notification of new message

**Main Success Scenario**:
1. Sarah logs in and sees unread message notification
2. Sarah navigates to conversations page
3. System displays list of conversations with unread indicator
4. Sarah clicks on conversation with Jennifer
5. System displays conversation thread with Jennifer's message
6. System marks conversation as read for Sarah
7. Sarah writes a reply to Jennifer
8. Sarah sends reply
9. System saves message and updates conversation timestamp
10. Jennifer receives email and in-app notification
11. Jennifer replies to Sarah via email
12. Action Mailbox processes inbound email
13. System adds Jennifer's reply to conversation thread
14. Sarah receives notification of new reply
15. Conversation continues until conclusion

**Alternative Flows**:
- **11a**: Jennifer replies via platform
  - Jennifer navigates to conversation page
  - Jennifer writes and sends message
  - Continue from step 14
- **15a**: Sarah decides to block Jennifer
  - Sarah clicks "Block" in conversation
  - System confirms blocking action
  - Conversation becomes read-only and hidden
  - Jennifer can no longer message Sarah

**Postconditions**:
- Both parties have communicated successfully
- Conversation history is preserved
- Notifications keep both parties updated

**Business Rules**:
- Messages are ordered chronologically
- Read/unread status is tracked per user
- Email replies are supported via inbound email tokens
- Either participant can block the conversation

### Use Case 4: Hiring Process and Celebration Package

**Primary Actors**: Sarah (Developer), Jennifer (Business)
**Goal**: Finalize hiring and request celebration package

**Preconditions**:
- Sarah and Jennifer have agreed on job offer
- Sarah has accepted the offer

**Main Success Scenario (Business)**:
1. Jennifer navigates to "Request Hiring Invoice" page
2. System presents hiring invoice request form
3. Jennifer enters hiring details:
   - Developer Name: Sarah Johnson
   - Position: Senior Rails Developer
   - Start Date: Next month
   - Employment Type: Full-time employment
   - Annual Salary: $140,000
   - Billing Address: Company address
4. Jennifer submits request
5. System saves request and notifies admin
6. Admin reviews request and sends official invoice

**Main Success Scenario (Developer)**:
1. Sarah navigates to "Request Celebration Package" page
2. System presents celebration package request form
3. Sarah enters hiring details:
   - Company: FinTech Startup
   - Position: Senior Rails Developer
   - Start Date: Next month
   - Employment Type: Full-time employment
   - Shipping Address: Sarah's home address
4. Sarah submits request
5. System saves request and notifies admin
6. Admin reviews request and ships celebration package

**Postconditions**:
- Hiring is officially logged in the system
- Admin is notified for invoicing and fulfillment
- Both parties have completed their respective processes

**Business Rules**:
- Hiring invoice requests require detailed hiring information
- Celebration package requests are for developers who found jobs via platform
- Admin approval is required for both processes

### Use Case 5: Administrative Content Management

**Primary Actor**: Admin User
**Goal**: Manage specialties and monitor platform activity

**Preconditions**:
- User is logged in with admin privileges

**Main Success Scenario (Specialty Management)**:
1. Admin navigates to admin dashboard
2. Admin clicks on "Specialties" management
3. System displays list of existing specialties with developer counts
4. Admin decides to add a new specialty: "Hotwire"
5. Admin clicks "New Specialty"
6. Admin enters specialty name and saves
7. System creates new specialty and it appears in list
8. Admin decides to edit an existing specialty: "React" -> "React.js"
9. Admin clicks "Edit" next to "React"
10. Admin updates name and saves
11. System updates specialty name

**Main Success Scenario (Conversation Monitoring)**:
1. Admin navigates to "Conversations" section in admin panel
2. System displays list of all conversations
3. Admin filters conversations by developer or business
4. Admin clicks on a conversation to view full history
5. System displays conversation thread for monitoring purposes
6. Admin navigates to "Blocked Conversations"
7. System displays list of all blocked conversations for review

**Postconditions**:
- Specialties are updated and available for developers
- Platform conversations are monitored for compliance
- Admin has full oversight of platform activity

**Business Rules**:
- Only admins can manage specialties
- Specialty names must be unique
- Admins can view all conversations but cannot participate
- Admin actions are logged for auditing

---

**Next Steps**: Proceed to system architecture documentation to outline the proposed architecture for the Spring Boot + React migration based on these personas and use cases.