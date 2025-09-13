#!/bin/bash

# E2E Test Script for Admin Functionalities

# Configuration
BASE_URL="http://localhost:8083"
ADMIN_EMAIL="admin_$(date +%s)_$((RANDOM % 10000))@example.com"
ADMIN_PASSWORD="password"
DEVELOPER_EMAIL="dev_admin_$(date +%s)_$((RANDOM % 10000))@example.com"
DEVELOPER_PASSWORD="password"
BUSINESS_EMAIL="biz_admin_$(date +%s)_$((RANDOM % 10000))@example.com"
BUSINESS_PASSWORD="password"

# Helper functions
# Helper functions for E2E test scripts

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
BOLD='\033[1m'
NC='\033[0m' # No Color

# Test results
TOTAL_TESTS=0
PASSED_TESTS=0
FAILURES=0

# Helper functions
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_header() {
    echo -e "${CYAN}${BOLD}$1${NC}"
}

# test_response <description> <response> <expected_status>
test_response() {
    local description="$1"
    local response="$2"
    local expected_status="$3"
    local actual_status=$(echo "$response" | tail -n1)
    
    TOTAL_TESTS=$((TOTAL_TESTS + 1))
    
    if [ "$actual_status" = "$expected_status" ]; then
        log_success "$description (Status: $actual_status)"
        PASSED_TESTS=$((PASSED_TESTS + 1))
        return 0
    else
        log_error "$description (Expected: $expected_status, Got: $actual_status)"
        echo "Response: $response"
        FAILURES=$((FAILURES + 1))
        return 1
    fi
}

# extract_json_value <json> <key>
extract_json_value() {
    echo "$1" | grep -o "\"$2\":[^,}]*" | cut -d':' -f2 | tr -d '"' | tr -d ' ' | head -n 1
}

# assert_json_contains <json> <key> <value> <message>
assert_json_contains() {
    TOTAL_TESTS=$((TOTAL_TESTS + 1))
    JSON=$1
    KEY=$2
    VALUE=$3
    MESSAGE=$4

    if echo "$JSON" | grep -o "\"$KEY\":\"$VALUE\"" | grep -q "$VALUE"; then
        log_success "$MESSAGE"
        PASSED_TESTS=$((PASSED_TESTS + 1))
    else
        log_error "$MESSAGE (Expected to find '$KEY':'$VALUE')"
        FAILURES=$((FAILURES + 1))
    fi
}

# assert_paginated_response_contains <json> <key> <value> <message>
assert_paginated_response_contains() {
    TOTAL_TESTS=$((TOTAL_TESTS + 1))
    JSON=$1
    KEY=$2
    VALUE=$3
    MESSAGE=$4

    if echo "$JSON" | grep -q "\"content\":.*\"$KEY\":\"$VALUE\""; then
        log_success "$MESSAGE"
        PASSED_TESTS=$((PASSED_TESTS + 1))
    else
        log_error "$MESSAGE (Expected to find '$KEY':'$VALUE' in paginated response)"
        FAILURES=$((FAILURES + 1))
    fi
}

# print_results
print_results() {
    echo "Total Tests: $TOTAL_TESTS"
    echo "Passed: $PASSED_TESTS"
    echo "Failed: $FAILURES"
    if [ "$FAILURES" -eq 0 ]; then
        log_success "🎉 All tests passed!"
    else
        log_error "❌ Some tests failed. Please review the errors above."
    fi
}

# Test results
TOTAL_TESTS=0
PASSED_TESTS=0

# Cleanup function
cleanup() {
    log_info "Cleaning up test data..."
    # No specific cleanup needed for this script as it mostly reads data
}

# Setup: Create an admin user, a developer, and a business
setup_users() {
    log_header "🔧 Setting up test users"

    # Register Admin User
    log_info "Registering admin user..."
    ADMIN_REG_RESPONSE=$(curl -s -w "\n%{http_code}" \
        -X POST \
        -H "Content-Type: application/json" \
        -d "{\"email\": \"$ADMIN_EMAIL\", \"password\": \"$ADMIN_PASSWORD\", \"passwordConfirmation\": \"$ADMIN_PASSWORD\", \"userType\": \"ADMIN\"}" \
        "$BASE_URL/api/auth/register")
    ADMIN_REG_STATUS=$(echo "$ADMIN_REG_RESPONSE" | tail -n1)
    ADMIN_REG_BODY=$(echo "$ADMIN_REG_RESPONSE" | head -n -1)
    test_response "Admin user registration" "$ADMIN_REG_RESPONSE" "200"
    ADMIN_TOKEN=$(extract_json_value "$ADMIN_REG_BODY" "token")
    log_info "Admin JWT Token extracted: ${ADMIN_TOKEN:0:20}..."

    # Register Developer User
    log_info "Registering developer user..."
    DEV_REG_RESPONSE=$(curl -s -w "\n%{http_code}" \
        -X POST \
        -H "Content-Type: application/json" \
        -d "{\"email\": \"$DEVELOPER_EMAIL\", \"password\": \"$DEVELOPER_PASSWORD\", \"passwordConfirmation\": \"$DEVELOPER_PASSWORD\", \"userType\": \"DEVELOPER\"}" \
        "$BASE_URL/api/auth/register")
    DEV_REG_STATUS=$(echo "$DEV_REG_RESPONSE" | tail -n1)
    DEV_REG_BODY=$(echo "$DEV_REG_RESPONSE" | head -n -1)
    test_response "Developer user registration" "$DEV_REG_RESPONSE" "200"
    DEV_TOKEN=$(extract_json_value "$DEV_REG_BODY" "token")

    # Create Developer Profile
    log_info "Creating developer profile..."
    CREATE_DEV_RESPONSE=$(curl -s -w "\n%{http_code}" \
        -X POST \
        -H "Content-Type: application/json" \
        -H "Authorization: Bearer $DEV_TOKEN" \
        -d "{\"name\": \"Admin Test Developer\", \"hero\": \"A hero for admin tests.\", \"bio\": \"A developer for admin tests.\", \"location\": \"Test City\"}" \
        "$BASE_URL/api/developers")
    CREATE_DEV_STATUS=$(echo "$CREATE_DEV_RESPONSE" | tail -n1)
    CREATE_DEV_BODY=$(echo "$CREATE_DEV_RESPONSE" | head -n -1)
    test_response "Create developer profile" "$CREATE_DEV_RESPONSE" "201"
    DEVELOPER_ID=$(extract_json_value "$CREATE_DEV_BODY" "id")
    echo "Developer ID created: $DEVELOPER_ID"

    # Register Business User
    log_info "Registering business user..."
    BIZ_REG_RESPONSE=$(curl -s -w "\n%{http_code}" \
        -X POST \
        -H "Content-Type: application/json" \
        -d "{\"email\": \"$BUSINESS_EMAIL\", \"password\": \"$BUSINESS_PASSWORD\", \"passwordConfirmation\": \"$BUSINESS_PASSWORD\", \"userType\": \"BUSINESS\"}" \
        "$BASE_URL/api/auth/register")
    test_response "Business user registration" "$BIZ_REG_RESPONSE" "200"
}

# Test Cases
test_admin_endpoints() {
    log_header "🔬 Testing Admin Endpoints"

    # Test: Get Users
    log_info "Getting all users..."
    GET_USERS_RESPONSE=$(curl -s -w "\n%{http_code}" \
        -X GET \
        -H "Authorization: Bearer $ADMIN_TOKEN" \
        "$BASE_URL/api/admin/users?size=1000")
    test_response "Get all users" "$GET_USERS_RESPONSE" "200"
    GET_USERS_BODY=$(echo "$GET_USERS_RESPONSE" | head -n -1)
    assert_paginated_response_contains "$GET_USERS_BODY" "email" "$DEVELOPER_EMAIL" "Get users response contains developer email"

    # Test: Get Conversations
    log_info "Getting all conversations..."
    GET_CONVOS_RESPONSE=$(curl -s -w "\n%{http_code}" \
        -X GET \
        -H "Authorization: Bearer $ADMIN_TOKEN" \
        "$BASE_URL/api/admin/conversations")
    test_response "Get all conversations" "$GET_CONVOS_RESPONSE" "200"

    # Test: Invisiblize Developer
    log_info "Invisiblizing developer profile..."
    INVISIBLIZE_RESPONSE=$(curl -s -w "\n%{http_code}" \
        -X POST \
        -H "Authorization: Bearer $ADMIN_TOKEN" \
        "$BASE_URL/api/admin/developers/$DEVELOPER_ID/invisiblize")
    test_response "Invisiblize developer profile" "$INVISIBLIZE_RESPONSE" "204"

    # Verify developer is now invisible
    log_info "Verifying developer is invisible..."
    GET_DEV_RESPONSE=$(curl -s -w "\n%{http_code}" -X GET "$BASE_URL/api/developers/$DEVELOPER_ID")
    assert_json_contains "$GET_DEV_RESPONSE" "searchStatus" "NOT_INTERESTED" "Developer search status is NOT_INTERESTED"

    # Test: Get Referrals
    log_info "Getting all referrals..."
    GET_REFERRALS_RESPONSE=$(curl -s -w "\n%{http_code}" \
        -X GET \
        -H "Authorization: Bearer $ADMIN_TOKEN" \
        "$BASE_URL/api/admin/referrals")
    test_response "Get all referrals" "$GET_REFERRALS_RESPONSE" "200"
}

# Main execution
log_header "🚀 Starting E2E Admin Workflow Tests"
log_info "Base URL: $BASE_URL"
log_info "Timestamp: $(date)"

setup_users
test_admin_endpoints

log_header "📊 E2E Admin Workflow Test Results"
print_results
cleanup

exit $FAILURES
