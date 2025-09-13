#!/bin/bash

# E2E Messaging Workflow Test Script
# Tests conversations and messages between developers and businesses.

# Configuration
BASE_URL="http://localhost:8083"
API_BASE="$BASE_URL/api"
AUTH_BASE="$API_BASE/auth"
DEVELOPERS_BASE="$API_BASE/developers"
BUSINESSES_BASE="$API_BASE/businesses"
CONVERSATIONS_BASE="$API_BASE/conversations"
MESSAGES_BASE="$API_BASE/messages"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Test counters
TOTAL_TESTS=0
PASSED_TESTS=0
FAILED_TESTS=0

# Test results storage
TEST_RESULTS=""

# Helper functions
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
    PASSED_TESTS=$((PASSED_TESTS + 1))
    TEST_RESULTS+="\n✅ $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
    FAILED_TESTS=$((FAILED_TESTS + 1))
    TEST_RESULTS+="\n❌ $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

increment_test() {
    TOTAL_TESTS=$((TOTAL_TESTS + 1))
}

# Test HTTP response
test_response() {
    local description="$1"
    local response="$2"
    local expected_status="$3"
    local actual_status=$(echo "$response" | tail -n1)
    
    increment_test
    
    if [ "$actual_status" = "$expected_status" ]; then
        log_success "$description (Status: $actual_status)"
        return 0
    else
        log_error "$description (Expected: $expected_status, Got: $actual_status)"
        echo "Response: $response"
        return 1
    fi
}

# Test JSON contains key
test_json_key() {
    local description="$1"
    local json="$2"
    local key="$3"
    
    increment_test
    
    if echo "$json" | grep -q "\"$key\""; then
        log_success "$description"
        return 0
    else
        log_error "$description - Key '$key' not found in response"
        echo "Response: $json"
        return 1
    fi
}

# Extract JSON value
extract_json_value() {
    local json="$1"
    local key="$2"
    echo "$json" | grep -o "\"$key\":[^,}]*" | cut -d':' -f2 | tr -d '"' | tr -d ' ' | head -n 1
}

# Generate unique email
generate_email() {
    local prefix="$1"
    echo "${prefix}_$(date +%s)_$(shuf -i 1000-9999 -n 1)@example.com"
}

# Cleanup function
cleanup() {
    log_info "Cleaning up test data..."
    # No cleanup needed for this script
}

# Set up cleanup trap
trap cleanup EXIT

echo "=================================================="
echo "🚀 Starting E2E Messaging Workflow Tests"
echo "=================================================="
echo "Base URL: $BASE_URL"
echo "Timestamp: $(date)"
echo ""

# Generate user data
DEV_EMAIL=$(generate_email "dev")
BIZ_EMAIL=$(generate_email "biz")
PASSWORD="password123"

log_info "Generated developer email: $DEV_EMAIL"
log_info "Generated business email: $BIZ_EMAIL"

# ================================================
# PHASE 1: CREATE DEVELOPER USER & PROFILE
# ================================================
echo ""
echo "👤 PHASE 1: Create Developer User & Profile"
echo "============================================"

log_info "Registering developer user..."

DEV_REGISTER_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -X POST \
    -H "Content-Type: application/json" \
    -d "{
        \"email\": \"$DEV_EMAIL\",
        \"password\": \"$PASSWORD\",
        \"passwordConfirmation\": \"$PASSWORD\"
    }" \
    "$AUTH_BASE/register")

DEV_REGISTER_STATUS=$(echo "$DEV_REGISTER_RESPONSE" | tail -n1)
DEV_REGISTER_BODY=$(echo "$DEV_REGISTER_RESPONSE" | head -n -1)

test_response "Developer user registration" "$DEV_REGISTER_RESPONSE" "200"

if [ "$DEV_REGISTER_STATUS" = "200" ]; then
    DEV_JWT_TOKEN=$(extract_json_value "$DEV_REGISTER_BODY" "token")
    log_info "Developer JWT Token extracted: ${DEV_JWT_TOKEN:0:20}..."
else
    log_error "Failed to register developer user. Exiting."
    exit 1
fi

log_info "Creating developer profile..."

CREATE_DEV_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -X POST \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $DEV_JWT_TOKEN" \
    -d '{
        "name": "Alice Developer",
        "hero": "A messaging hero",
        "bio": "Full stack developer",
        "location": "San Francisco"
    }' \
    "$DEVELOPERS_BASE")

CREATE_DEV_STATUS=$(echo "$CREATE_DEV_RESPONSE" | tail -n1)
CREATE_DEV_BODY=$(echo "$CREATE_DEV_RESPONSE" | head -n -1)

test_response "Create developer profile" "$CREATE_DEV_RESPONSE" "201"

if [ "$CREATE_DEV_STATUS" = "201" ]; then
    DEVELOPER_ID=$(extract_json_value "$CREATE_DEV_BODY" "id")
    log_info "Developer ID created: $DEVELOPER_ID"
else
    log_error "Failed to create developer profile. Exiting."
    exit 1
fi

# ================================================
# PHASE 2: CREATE BUSINESS USER & PROFILE
# ================================================
echo ""
echo "🏢 PHASE 2: Create Business User & Profile"
echo "==========================================="

log_info "Registering business user..."

BIZ_REGISTER_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -X POST \
    -H "Content-Type: application/json" \
    -d "{
        \"email\": \"$BIZ_EMAIL\",
        \"password\": \"$PASSWORD\",
        \"passwordConfirmation\": \"$PASSWORD\"
    }" \
    "$AUTH_BASE/register")

BIZ_REGISTER_STATUS=$(echo "$BIZ_REGISTER_RESPONSE" | tail -n1)
BIZ_REGISTER_BODY=$(echo "$BIZ_REGISTER_RESPONSE" | head -n -1)

test_response "Business user registration" "$BIZ_REGISTER_RESPONSE" "200"

if [ "$BIZ_REGISTER_STATUS" = "200" ]; then
    BIZ_JWT_TOKEN=$(extract_json_value "$BIZ_REGISTER_BODY" "token")
    log_info "Business JWT Token extracted: ${BIZ_JWT_TOKEN:0:20}..."
else
    log_error "Failed to register business user. Exiting."
    exit 1
fi

log_info "Creating business profile..."

CREATE_BIZ_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -X POST \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $BIZ_JWT_TOKEN" \
    -d '{
        "name": "Tech Solutions LLC",
        "bio": "Technology consulting company",
        "location": "New York"
    }' \
    "$BUSINESSES_BASE")

CREATE_BIZ_STATUS=$(echo "$CREATE_BIZ_RESPONSE" | tail -n1)
CREATE_BIZ_BODY=$(echo "$CREATE_BIZ_RESPONSE" | head -n -1)

test_response "Create business profile" "$CREATE_BIZ_RESPONSE" "201"

if [ "$CREATE_BIZ_STATUS" = "201" ]; then
    BUSINESS_ID=$(extract_json_value "$CREATE_BIZ_BODY" "id")
    log_info "Business ID created: $BUSINESS_ID"
else
    log_error "Failed to create business profile. Exiting."
    exit 1
fi

# ================================================
# PHASE 3: CREATE CONVERSATION
# ================================================
echo ""
echo "💬 PHASE 3: Create Conversation"
echo "==============================="

log_info "Creating conversation between developer and business..."

CREATE_CONV_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -X POST \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $BIZ_JWT_TOKEN" \
    -d "{
        \"developerId\": $DEVELOPER_ID,
        \"businessId\": $BUSINESS_ID
    }" \
    "$CONVERSATIONS_BASE")

CREATE_CONV_STATUS=$(echo "$CREATE_CONV_RESPONSE" | tail -n1)
CREATE_CONV_BODY=$(echo "$CREATE_CONV_RESPONSE" | head -n -1)

test_response "Create conversation" "$CREATE_CONV_RESPONSE" "201"

if [ "$CREATE_CONV_STATUS" = "201" ]; then
    CONVERSATION_ID=$(extract_json_value "$CREATE_CONV_BODY" "id")
    log_info "Conversation ID created: $CONVERSATION_ID"
    test_json_key "Conversation contains developer" "$CREATE_CONV_BODY" "developer"
    test_json_key "Conversation contains business" "$CREATE_CONV_BODY" "business"
else
    log_error "Failed to create conversation. Exiting."
    exit 1
fi

# ================================================
# PHASE 4: SEND MESSAGES
# ================================================
echo ""
echo "📨 PHASE 4: Send Messages"
echo "========================="

log_info "Business sending first message..."

# Debug: Show what we're sending
echo "DEBUG: Sending to $MESSAGES_BASE"
echo "DEBUG: Token: ${BIZ_JWT_TOKEN:0:20}..."
echo "DEBUG: ConversationID: $CONVERSATION_ID"
echo "DEBUG: JSON: {\"conversationId\": $CONVERSATION_ID, \"content\": \"Hello! We are interested in your profile.\"}"

SEND_MSG1_RESPONSE=$(curl -s -w "\n%{http_code}" \
    --connect-timeout 10 \
    --max-time 30 \
    -X POST \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $BIZ_JWT_TOKEN" \
    -d "{\"conversationId\": $CONVERSATION_ID, \"content\": \"Hello! We are interested in your profile.\"}" \
    "$MESSAGES_BASE")

SEND_MSG1_STATUS=$(echo "$SEND_MSG1_RESPONSE" | tail -n1)
SEND_MSG1_BODY=$(echo "$SEND_MSG1_RESPONSE" | head -n -1)

test_response "Send first message" "$SEND_MSG1_RESPONSE" "201"

if [ "$SEND_MSG1_STATUS" = "201" ]; then
    MESSAGE1_ID=$(extract_json_value "$SEND_MSG1_BODY" "id")
    log_info "First message ID: $MESSAGE1_ID"
fi

log_info "Developer replying to message..."

SEND_MSG2_RESPONSE=$(curl -s -w "\n%{http_code}" \
    --connect-timeout 10 \
    --max-time 30 \
    -X POST \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $DEV_JWT_TOKEN" \
    -d "{\"conversationId\": $CONVERSATION_ID, \"content\": \"Thank you for reaching out! I would love to learn more about the opportunity.\"}" \
    "$MESSAGES_BASE")

test_response "Send reply message" "$SEND_MSG2_RESPONSE" "201"

# ================================================
# PHASE 5: LIST CONVERSATIONS
# ================================================
echo ""
echo "📋 PHASE 5: List Conversations"
echo "==============================="

log_info "Getting developer's conversations..."

DEV_CONV_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -H "Authorization: Bearer $DEV_JWT_TOKEN" \
    "$CONVERSATIONS_BASE")

test_response "Get developer conversations" "$DEV_CONV_RESPONSE" "200"

log_info "Getting business's conversations..."

BIZ_CONV_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -H "Authorization: Bearer $BIZ_JWT_TOKEN" \
    "$CONVERSATIONS_BASE")

test_response "Get business conversations" "$BIZ_CONV_RESPONSE" "200"

# ================================================
# PHASE 6: GET CONVERSATION MESSAGES
# ================================================
echo ""
echo "💭 PHASE 6: Get Conversation Messages"
echo "====================================="

log_info "Getting messages from conversation..."

GET_MSGS_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -H "Authorization: Bearer $DEV_JWT_TOKEN" \
    "$CONVERSATIONS_BASE/$CONVERSATION_ID/messages")

GET_MSGS_STATUS=$(echo "$GET_MSGS_RESPONSE" | tail -n1)
GET_MSGS_BODY=$(echo "$GET_MSGS_RESPONSE" | head -n -1)

test_response "Get conversation messages" "$GET_MSGS_RESPONSE" "200"

if [ "$GET_MSGS_STATUS" = "200" ]; then
    # Check if messages array contains content
    increment_test
    if echo "$GET_MSGS_BODY" | grep -q "interested in your profile"; then
        log_success "Messages contain expected content"
    else
        log_error "Messages do not contain expected content"
    fi
fi

# ================================================
# PHASE 7: FINAL REPORT
# ================================================
echo ""
echo "=================================================="
echo "📊 E2E Messaging Workflow Test Results"
echo "=================================================="
echo "Total Tests: $TOTAL_TESTS"
echo "Passed: $PASSED_TESTS"
echo "Failed: $FAILED_TESTS"
echo "Success Rate: $(( PASSED_TESTS * 100 / TOTAL_TESTS ))%"
echo ""

if [ $FAILED_TESTS -eq 0 ]; then
    echo -e "${GREEN}🎉 All messaging tests passed!${NC}"
    EXIT_CODE=0
else
    echo -e "${RED}❌ Some messaging tests failed. Please review the errors above.${NC}"
    EXIT_CODE=1
fi

echo ""
echo "Test Summary:"
echo -e "$TEST_RESULTS"
echo ""
echo "Test completed at: $(date)"
echo "=================================================="

exit $EXIT_CODE