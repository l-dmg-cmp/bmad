#!/bin/bash

# E2E Notification Token Workflow Test Script
# Tests notification token management.

# Configuration
BASE_URL="http://localhost:8083"
API_BASE="$BASE_URL/api"
AUTH_BASE="$API_BASE/auth"
NOTIFICATIONS_BASE="$API_BASE/notification_tokens"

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
    echo "notif_$(date +%s)_$(shuf -i 1000-9999 -n 1)@example.com"
}

# Generate unique token
generate_token() {
    echo "token_$(date +%s)_$(shuf -i 10000-99999 -n 1)"
}

# Cleanup function
cleanup() {
    log_info "Cleaning up test data..."
    # No cleanup needed for this script
}

# Set up cleanup trap
trap cleanup EXIT

echo "=================================================="
echo "🚀 Starting E2E Notification Token Workflow Tests"
echo "=================================================="
echo "Base URL: $BASE_URL"
echo "Timestamp: $(date)"
echo ""

# Generate user data
USER_EMAIL=$(generate_email)
USER_PASSWORD="password123"
DEVICE_TOKEN=$(generate_token)

log_info "Generated user email: $USER_EMAIL"
log_info "Generated device token: $DEVICE_TOKEN"

# ================================================
# PHASE 1: USER REGISTRATION & LOGIN
# ================================================
echo ""
echo "👤 PHASE 1: User Registration & Login"
echo "======================================"

log_info "Registering a new user..."

REGISTER_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -X POST \
    -H "Content-Type: application/json" \
    -d "{
        \"email\": \"$USER_EMAIL\",
        \"password\": \"$USER_PASSWORD\",
        \"passwordConfirmation\": \"$USER_PASSWORD\"
    }" \
    "$AUTH_BASE/register")

REGISTER_STATUS=$(echo "$REGISTER_RESPONSE" | tail -n1)
REGISTER_BODY=$(echo "$REGISTER_RESPONSE" | head -n -1)

test_response "User registration" "$REGISTER_RESPONSE" "200"

if [ "$REGISTER_STATUS" = "200" ]; then
    JWT_TOKEN=$(extract_json_value "$REGISTER_BODY" "token")
    log_info "JWT Token extracted: ${JWT_TOKEN:0:20}..."
else
    log_error "Failed to register user. Exiting."
    exit 1
fi

# ================================================
# PHASE 2: CREATE NOTIFICATION TOKEN
# ================================================
echo ""
echo "📱 PHASE 2: Create Notification Token"
echo "====================================="

log_info "Creating iOS notification token..."

CREATE_TOKEN_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -X POST \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $JWT_TOKEN" \
    -d "{
        \"token\": \"$DEVICE_TOKEN\",
        \"platform\": \"ios\"
    }" \
    "$NOTIFICATIONS_BASE")

CREATE_TOKEN_STATUS=$(echo "$CREATE_TOKEN_RESPONSE" | tail -n1)
CREATE_TOKEN_BODY=$(echo "$CREATE_TOKEN_RESPONSE" | head -n -1)

test_response "Create notification token" "$CREATE_TOKEN_RESPONSE" "200"

if [ "$CREATE_TOKEN_STATUS" = "200" ]; then
    test_json_key "Token response contains token" "$CREATE_TOKEN_BODY" "token"
    test_json_key "Token response contains platform" "$CREATE_TOKEN_BODY" "platform"
    
    TOKEN_ID=$(extract_json_value "$CREATE_TOKEN_BODY" "id")
    log_info "Notification token ID: $TOKEN_ID"
else
    log_error "Failed to create notification token. Exiting."
    exit 1
fi

# ================================================
# PHASE 3: UPDATE NOTIFICATION TOKEN
# ================================================
echo ""
echo "🔄 PHASE 3: Update Notification Token"
echo "====================================="

log_info "Updating notification token platform to Android..."

UPDATE_TOKEN_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -X POST \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $JWT_TOKEN" \
    -d "{
        \"token\": \"$DEVICE_TOKEN\",
        \"platform\": \"android\"
    }" \
    "$NOTIFICATIONS_BASE")

UPDATE_TOKEN_STATUS=$(echo "$UPDATE_TOKEN_RESPONSE" | tail -n1)
UPDATE_TOKEN_BODY=$(echo "$UPDATE_TOKEN_RESPONSE" | head -n -1)

test_response "Update notification token" "$UPDATE_TOKEN_RESPONSE" "200"

if [ "$UPDATE_TOKEN_STATUS" = "200" ]; then
    # Verify the platform was updated
    PLATFORM_VALUE=$(extract_json_value "$UPDATE_TOKEN_BODY" "platform")
    increment_test
    if [ "$PLATFORM_VALUE" = "android" ]; then
        log_success "Platform updated correctly to android"
    else
        log_error "Platform not updated (Expected: android, Got: $PLATFORM_VALUE)"
    fi
fi

# ================================================
# PHASE 4: CREATE SECOND TOKEN
# ================================================
# ================================================
# PHASE 4: CREATE SECOND TOKEN
# ================================================
echo ""
echo "📱 PHASE 4: Create Second Token"
echo "==============================="

SECOND_TOKEN=$(generate_token)
log_info "Creating second notification token: $SECOND_TOKEN"

CREATE_TOKEN2_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -X POST \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $JWT_TOKEN" \
    -d "{
        \"token\": \"$SECOND_TOKEN\",
        \"platform\": \"web\"
    }" \
    "$NOTIFICATIONS_BASE")

test_response "Create second notification token" "$CREATE_TOKEN2_RESPONSE" "200"

# ================================================
# PHASE 5: DELETE NOTIFICATION TOKEN
# ================================================
echo ""
echo "🗑️ PHASE 5: Delete Notification Token"
echo "======================================"

log_info "Deleting first notification token..."

DELETE_TOKEN_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -X DELETE \
    -H "Authorization: Bearer $JWT_TOKEN" \
    "$NOTIFICATIONS_BASE/$DEVICE_TOKEN")

test_response "Delete notification token" "$DELETE_TOKEN_RESPONSE" "200"

# ================================================
# PHASE 6: VERIFY TOKEN DELETION
# ================================================
echo ""
echo "🔍 PHASE 6: Verify Token Deletion"
echo "================================="

log_info "Attempting to delete already deleted token (should fail)..."

DELETE_TOKEN2_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -X DELETE \
    -H "Authorization: Bearer $JWT_TOKEN" \
    "$NOTIFICATIONS_BASE/$DEVICE_TOKEN")

DELETE_TOKEN2_STATUS=$(echo "$DELETE_TOKEN2_RESPONSE" | tail -n1)

increment_test
if [ "$DELETE_TOKEN2_STATUS" = "404" ] || [ "$DELETE_TOKEN2_STATUS" = "200" ]; then
    log_success "Delete non-existent token handled correctly (Status: $DELETE_TOKEN2_STATUS)"
else
    log_error "Delete non-existent token should return 404 or 200 (Got: $DELETE_TOKEN2_STATUS)"
fi

# ================================================
# PHASE 7: TEST UNAUTHORIZED ACCESS
# ================================================
echo ""
echo "🚫 PHASE 7: Test Unauthorized Access"
echo "===================================="

log_info "Testing notification token creation without authentication..."

UNAUTH_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -X POST \
    -H "Content-Type: application/json" \
    -d "{
        \"token\": \"unauthorized_token\",
        \"platform\": \"ios\"
    }" \
    "$NOTIFICATIONS_BASE")

UNAUTH_STATUS=$(echo "$UNAUTH_RESPONSE" | tail -n1)

increment_test
if [ "$UNAUTH_STATUS" = "401" ]; then
    log_success "Unauthorized access correctly denied (Status: $UNAUTH_STATUS)"
else
    log_error "Unauthorized access should be denied (Got: $UNAUTH_STATUS)"
fi

# ================================================
# PHASE 8: FINAL REPORT
# ================================================
echo ""
echo "=================================================="
echo "📊 E2E Notification Token Workflow Test Results"
echo "=================================================="
echo "Total Tests: $TOTAL_TESTS"
echo "Passed: $PASSED_TESTS"
echo "Failed: $FAILED_TESTS"
echo "Success Rate: $(( PASSED_TESTS * 100 / TOTAL_TESTS ))%"
echo ""

if [ $FAILED_TESTS -eq 0 ]; then
    echo -e "${GREEN}🎉 All notification token tests passed!${NC}"
    EXIT_CODE=0
else
    echo -e "${RED}❌ Some notification token tests failed. Please review the errors above.${NC}"
    EXIT_CODE=1
fi

echo ""
echo "Test Summary:"
echo -e "$TEST_RESULTS"
echo ""
echo "Test completed at: $(date)"
echo "=================================================="

exit $EXIT_CODE