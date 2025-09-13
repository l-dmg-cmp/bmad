#!/bin/bash

# E2E Business Workflow Test Script
# Tests creating and updating business profiles.

# Configuration
BASE_URL="http://localhost:8083"
API_BASE="$BASE_URL/api"
AUTH_BASE="$API_BASE/auth"
BUSINESSES_BASE="$API_BASE/businesses"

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
    echo "biz_$(date +%s)_$(shuf -i 1000-9999 -n 1)@example.com"
}

# Cleanup function
cleanup() {
    log_info "Cleaning up test data..."
    # No cleanup needed for this script
}

# Set up cleanup trap
trap cleanup EXIT

echo "=================================================="
echo "🚀 Starting E2E Business Workflow Tests"
echo "=================================================="
echo "Base URL: $BASE_URL"
echo "Timestamp: $(date)"
echo ""

# Generate user data
USER_EMAIL=$(generate_email)
USER_PASSWORD="password123"

log_info "Generated user email: $USER_EMAIL"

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
# PHASE 2: CREATE BUSINESS PROFILE
# ================================================
echo ""
echo "🏢 PHASE 2: Create Business Profile"
echo "===================================="

log_info "Creating a new business profile..."

CREATE_BIZ_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -X POST \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $JWT_TOKEN" \
    -d '{
        "name": "Tech Corp Inc",
        "bio": "Leading technology company.",
        "location": "New York",
        "profilePicture": "http://example.com/logo.jpg",
        "notifications": true,
        "invisible": false
    }' \
    "$BUSINESSES_BASE")

CREATE_BIZ_STATUS=$(echo "$CREATE_BIZ_RESPONSE" | tail -n1)
CREATE_BIZ_BODY=$(echo "$CREATE_BIZ_RESPONSE" | head -n -1)

test_response "Create business profile" "$CREATE_BIZ_RESPONSE" "201"

if [ "$CREATE_BIZ_STATUS" = "201" ]; then
    BUSINESS_ID=$(extract_json_value "$CREATE_BIZ_BODY" "id")
    log_info "Business ID created: $BUSINESS_ID"
    test_json_key "Business response contains notifications" "$CREATE_BIZ_BODY" "notifications"
    test_json_key "Business response contains invisible" "$CREATE_BIZ_BODY" "invisible"
else
    log_error "Failed to create business profile. Exiting."
    exit 1
fi

# ================================================
# PHASE 3: UPDATE BUSINESS PROFILE
# ================================================
echo ""
echo "🔄 PHASE 3: Update Business Profile"
echo "===================================="

log_info "Updating the business profile..."

UPDATE_BIZ_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -X PUT \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $JWT_TOKEN" \
    -d '{
        "name": "Tech Corporation Inc",
        "bio": "Leading technology company specializing in AI solutions.",
        "notifications": false,
        "invisible": true
    }' \
    "$BUSINESSES_BASE/$BUSINESS_ID")

UPDATE_BIZ_STATUS=$(echo "$UPDATE_BIZ_RESPONSE" | tail -n1)
UPDATE_BIZ_BODY=$(echo "$UPDATE_BIZ_RESPONSE" | head -n -1)

test_response "Update business profile" "$UPDATE_BIZ_RESPONSE" "200"

if [ "$UPDATE_BIZ_STATUS" = "200" ]; then
    # Verify the notifications setting was updated
    NOTIFICATIONS_VALUE=$(extract_json_value "$UPDATE_BIZ_BODY" "notifications")
    increment_test
    if [ "$NOTIFICATIONS_VALUE" = "false" ]; then
        log_success "Notifications setting updated correctly"
    else
        log_error "Notifications setting not updated (Expected: false, Got: $NOTIFICATIONS_VALUE)"
    fi
    
    # Verify the invisible setting was updated
    INVISIBLE_VALUE=$(extract_json_value "$UPDATE_BIZ_BODY" "invisible")
    increment_test
    if [ "$INVISIBLE_VALUE" = "true" ]; then
        log_success "Invisible setting updated correctly"
    else
        log_error "Invisible setting not updated (Expected: true, Got: $INVISIBLE_VALUE)"
    fi
fi

# ================================================
# PHASE 4: GET BUSINESS PROFILE
# ================================================
echo ""
echo "👀 PHASE 4: Get Business Profile"
echo "================================="

log_info "Getting business profile by ID..."

GET_BIZ_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -H "Authorization: Bearer $JWT_TOKEN" \
    "$BUSINESSES_BASE/$BUSINESS_ID")

GET_BIZ_STATUS=$(echo "$GET_BIZ_RESPONSE" | tail -n1)
GET_BIZ_BODY=$(echo "$GET_BIZ_RESPONSE" | head -n -1)

test_response "Get business by ID" "$GET_BIZ_RESPONSE" "200"

if [ "$GET_BIZ_STATUS" = "200" ]; then
    test_json_key "Business profile contains name" "$GET_BIZ_BODY" "name"
    test_json_key "Business profile contains notifications" "$GET_BIZ_BODY" "notifications"
    test_json_key "Business profile contains invisible" "$GET_BIZ_BODY" "invisible"
fi

# ================================================
# PHASE 5: FINAL REPORT
# ================================================
echo ""
echo "=================================================="
echo "📊 E2E Business Workflow Test Results"
echo "=================================================="
echo "Total Tests: $TOTAL_TESTS"
echo "Passed: $PASSED_TESTS"
echo "Failed: $FAILED_TESTS"
echo "Success Rate: $(( PASSED_TESTS * 100 / TOTAL_TESTS ))%"
echo ""

if [ $FAILED_TESTS -eq 0 ]; then
    echo -e "${GREEN}🎉 All business tests passed!${NC}"
    EXIT_CODE=0
else
    echo -e "${RED}❌ Some business tests failed. Please review the errors above.${NC}"
    EXIT_CODE=1
fi

echo ""
echo "Test Summary:"
echo -e "$TEST_RESULTS"
echo ""
echo "Test completed at: $(date)"
echo "=================================================="

exit $EXIT_CODE