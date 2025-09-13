#!/bin/bash

# E2E Notification Settings Workflow Test Script
# Tests managing user notification settings.

# Configuration
BASE_URL="http://localhost:8083"
API_BASE="$BASE_URL/api"
AUTH_BASE="$API_BASE/auth"
SETTINGS_BASE="$API_BASE/settings/notifications"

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

# Extract JSON value
extract_json_value() {
    local json="$1"
    local key="$2"
    echo "$json" | grep -o "\"$key\":[^,}]*" | cut -d':' -f2 | tr -d '"' | tr -d ' ' | head -n 1
}

# Generate unique email
generate_email() {
    echo "notif_settings_$(date +%s)_$(shuf -i 1000-9999 -n 1)@example.com"
}

# Cleanup function
cleanup() {
    log_info "Cleaning up test data..."
}

# Set up cleanup trap
trap cleanup EXIT

echo "=================================================="
echo "🚀 Starting E2E Notification Settings Workflow Tests"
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
# PHASE 2: GET NOTIFICATION SETTINGS
# ================================================
echo ""
echo "⚙️ PHASE 2: Get Notification Settings"
echo "===================================="

log_info "Getting notification settings..."

GET_SETTINGS_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -H "Authorization: Bearer $JWT_TOKEN" \
    "$SETTINGS_BASE")

test_response "Get notification settings" "$GET_SETTINGS_RESPONSE" "200"

# ================================================
# PHASE 3: UPDATE NOTIFICATION SETTINGS
# ================================================
echo ""
echo "🔄 PHASE 3: Update Notification Settings"
echo "======================================="

log_info "Updating notification settings..."

UPDATE_SETTINGS_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -X PUT \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $JWT_TOKEN" \
    -d '{
        "newMessages": false,
        "hiringRequests": false
    }' \
    "$SETTINGS_BASE")

test_response "Update notification settings" "$UPDATE_SETTINGS_RESPONSE" "200"

# ================================================
# PHASE 4: UNAUTHORIZED ACCESS
# ================================================
echo ""
echo "🚫 PHASE 4: Unauthorized Access"
echo "================================"

log_info "Testing unauthorized access to settings..."

UNAUTH_SETTINGS_RESPONSE=$(curl -s -w "\n%{http_code}" "$SETTINGS_BASE")

test_response "Unauthorized access to notification settings" "$UNAUTH_SETTINGS_RESPONSE" "401"

# ================================================
# PHASE 5: FINAL REPORT
# ================================================
echo ""
echo "=================================================="
echo "📊 E2E Notification Settings Test Results"
echo "=================================================="
echo "Total Tests: $TOTAL_TESTS"
echo "Passed: $PASSED_TESTS"
echo "Failed: $FAILED_TESTS"
echo "Success Rate: $(( PASSED_TESTS * 100 / TOTAL_TESTS ))%"
echo ""

if [ $FAILED_TESTS -eq 0 ]; then
    echo -e "${GREEN}🎉 All notification settings tests passed!${NC}"
    EXIT_CODE=0
else
    echo -e "${RED}❌ Some notification settings tests failed. Please review the errors above.${NC}"
    EXIT_CODE=1
fi

echo ""
echo "Test Summary:"
echo -e "$TEST_RESULTS"
echo ""
echo "Test completed at: $(date)"
echo "=================================================="

exit $EXIT_CODE