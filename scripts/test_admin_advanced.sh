#!/bin/bash

# E2E Test Script for Advanced Admin Functionalities
# Tests advanced admin capabilities, such as statistics.

# Configuration
BASE_URL="http://localhost:8083"
API_BASE="$BASE_URL/api"
AUTH_BASE="$API_BASE/auth"
ADMIN_BASE="$API_BASE/admin"
STATS_BASE="$ADMIN_BASE/stats"

ADMIN_EMAIL="admin_adv_$(date +%s)_$((RANDOM % 10000))@example.com"
ADMIN_PASSWORD="password"
USER_EMAIL="user_adv_$(date +%s)_$((RANDOM % 10000))@example.com"
USER_PASSWORD="password"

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

# Cleanup function
cleanup() {
    log_info "Cleaning up test data..."
}

# Set up cleanup trap
trap cleanup EXIT

echo "=================================================="
echo "🚀 Starting E2E Advanced Admin Workflow Tests"
echo "=================================================="
echo "Base URL: $BASE_URL"
echo "Timestamp: $(date)"
echo ""

# ================================================
# PHASE 1: USER REGISTRATION & LOGIN
# ================================================
echo ""
echo "👤 PHASE 1: User Registration & Login"
echo "======================================"

log_info "Registering an admin user..."
ADMIN_REG_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -X POST -H "Content-Type: application/json" \
    -d "{\"email\": \"$ADMIN_EMAIL\", \"password\": \"$ADMIN_PASSWORD\", \"passwordConfirmation\": \"$ADMIN_PASSWORD\", \"userType\": \"ADMIN\"}" \
    "$AUTH_BASE/register")
test_response "Admin user registration" "$ADMIN_REG_RESPONSE" "200"
ADMIN_TOKEN=$(extract_json_value "$(echo "$ADMIN_REG_RESPONSE" | head -n -1)" "token")

log_info "Registering a regular user..."
USER_REG_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -X POST -H "Content-Type: application/json" \
    -d "{\"email\": \"$USER_EMAIL\", \"password\": \"$USER_PASSWORD\", \"passwordConfirmation\": \"$USER_PASSWORD\"}" \
    "$AUTH_BASE/register")
test_response "Regular user registration" "$USER_REG_RESPONSE" "200"
USER_TOKEN=$(extract_json_value "$(echo "$USER_REG_RESPONSE" | head -n -1)" "token")
USER_ID=$(extract_json_value "$(echo "$USER_REG_RESPONSE" | head -n -1)" "id")

# ================================================
# PHASE 2: GET SYSTEM-WIDE STATISTICS
# ================================================
echo ""
echo "📊 PHASE 2: Get System-Wide Statistics"
echo "====================================="

log_info "Getting system-wide statistics as admin..."
STATS_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -H "Authorization: Bearer $ADMIN_TOKEN" \
    "$STATS_BASE")
test_response "Get system-wide statistics" "$STATS_RESPONSE" "200"

# ================================================
# PHASE 3: GET USER STATISTICS
# ================================================
echo ""
echo "📈 PHASE 3: Get User Statistics"
echo "================================"

log_info "Getting user statistics as admin..."
USER_STATS_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -H "Authorization: Bearer $ADMIN_TOKEN" \
    "$STATS_BASE/user/$USER_ID")
test_response "Get user statistics" "$USER_STATS_RESPONSE" "200"

# ================================================
# PHASE 4: UNAUTHORIZED ACCESS
# ================================================
echo ""
echo "🚫 PHASE 4: Unauthorized Access"
echo "================================"

log_info "Testing unauthorized access to system stats..."
UNAUTH_STATS_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -H "Authorization: Bearer $USER_TOKEN" \
    "$STATS_BASE")
test_response "Unauthorized access to system stats" "$UNAUTH_STATS_RESPONSE" "403"

log_info "Testing unauthorized access to user stats..."
UNAUTH_USER_STATS_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -H "Authorization: Bearer $USER_TOKEN" \
    "$STATS_BASE/user/$USER_ID")
test_response "Unauthorized access to user stats" "$UNAUTH_USER_STATS_RESPONSE" "403"

# ================================================
# PHASE 5: FINAL REPORT
# ================================================
echo ""
echo "=================================================="
echo "📊 E2E Advanced Admin Test Results"
echo "=================================================="
echo "Total Tests: $TOTAL_TESTS"
echo "Passed: $PASSED_TESTS"
echo "Failed: $FAILED_TESTS"
echo "Success Rate: $(( PASSED_TESTS * 100 / TOTAL_TESTS ))%"
echo ""

if [ $FAILED_TESTS -eq 0 ]; then
    echo -e "${GREEN}🎉 All advanced admin tests passed!${NC}"
    EXIT_CODE=0
else
    echo -e "${RED}❌ Some advanced admin tests failed. Please review the errors above.${NC}"
    EXIT_CODE=1
fi

echo ""
echo "Test Summary:"
echo -e "$TEST_RESULTS"
echo ""
echo "Test completed at: $(date)"
echo "=================================================="

exit $EXIT_CODE