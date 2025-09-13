#!/bin/bash

# E2E Authentication Workflow Test Script
# Tests user registration, login, and logout.

# Configuration
BASE_URL="http://localhost:8083"
API_BASE="$BASE_URL/api/auth"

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
    echo "test_$(date +%s)_$(shuf -i 1000-9999 -n 1)@example.com"
}

# Cleanup function
cleanup() {
    log_info "Cleaning up test data..."
    # No cleanup needed for this script
}

# Set up cleanup trap
trap cleanup EXIT

echo "=================================================="
echo "🚀 Starting E2E Authentication Workflow Tests"
echo "=================================================="
echo "Base URL: $BASE_URL"
echo "Timestamp: $(date)"
echo ""

# Generate user data
USER_EMAIL=$(generate_email)
USER_PASSWORD="password123"

log_info "Generated user email: $USER_EMAIL"

# ================================================
# PHASE 1: USER REGISTRATION
# ================================================
echo ""
echo "👤 PHASE 1: User Registration"
echo "============================"

log_info "Registering a new user..."

REGISTER_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -X POST \
    -H "Content-Type: application/json" \
    -d "{
        \"email\": \"$USER_EMAIL\",
        \"password\": \"$USER_PASSWORD\",
        \"passwordConfirmation\": \"$USER_PASSWORD\"
    }" \
    "$API_BASE/register")

REGISTER_STATUS=$(echo "$REGISTER_RESPONSE" | tail -n1)
REGISTER_BODY=$(echo "$REGISTER_RESPONSE" | head -n -1)

test_response "User registration" "$REGISTER_RESPONSE" "200"

if [ "$REGISTER_STATUS" = "200" ]; then
    test_json_key "Registration response contains token" "$REGISTER_BODY" "token"
    JWT_TOKEN=$(extract_json_value "$REGISTER_BODY" "token")
    log_info "JWT Token extracted: ${JWT_TOKEN:0:20}..."
else
    log_error "Failed to register user. Exiting."
    exit 1
fi

# ================================================
# PHASE 2: USER LOGIN
# ================================================
echo ""
echo "🔐 PHASE 2: User Login"
echo "======================"

log_info "Logging in with the new user..."

LOGIN_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -X POST \
    -H "Content-Type: application/json" \
    -d "{
        \"email\": \"$USER_EMAIL\",
        \"password\": \"$USER_PASSWORD\"
    }" \
    "$API_BASE/login")

LOGIN_STATUS=$(echo "$LOGIN_RESPONSE" | tail -n1)
LOGIN_BODY=$(echo "$LOGIN_RESPONSE" | head -n -1)

test_response "User login" "$LOGIN_RESPONSE" "200"

if [ "$LOGIN_STATUS" = "200" ]; then
    test_json_key "Login response contains token" "$LOGIN_BODY" "token"
    JWT_TOKEN=$(extract_json_value "$LOGIN_BODY" "token")
    log_info "JWT Token extracted: ${JWT_TOKEN:0:20}..."
else
    log_error "Failed to log in. Exiting."
    exit 1
fi

# ================================================
# PHASE 3: USER LOGOUT
# ================================================
echo ""
echo "🚪 PHASE 3: User Logout"
echo "======================"

log_info "Logging out the user..."

LOGOUT_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -X DELETE \
    -H "Authorization: Bearer $JWT_TOKEN" \
    "$API_BASE/logout")

test_response "User logout" "$LOGOUT_RESPONSE" "200"

# ================================================
# PHASE 4: VERIFY LOGOUT
# ================================================
echo ""
echo "🔍 PHASE 4: Verify Logout"
echo "========================"

log_info "Verifying that the token is now invalid..."

# Try to access a protected endpoint with the invalidated token
VERIFY_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -H "Authorization: Bearer $JWT_TOKEN" \
    "$BASE_URL/api/developers")

VERIFY_STATUS=$(echo "$VERIFY_RESPONSE" | tail -n1)

increment_test
if [ "$VERIFY_STATUS" = "401" ]; then
    log_success "Access with invalidated token correctly denied (Status: $VERIFY_STATUS)"
else
    log_error "Access with invalidated token should be denied (Got: $VERIFY_STATUS)"
fi

# ================================================
# PHASE 5: FINAL REPORT
# ================================================
echo ""
echo "=================================================="
echo "📊 E2E Authentication Workflow Test Results"
echo "=================================================="
echo "Total Tests: $TOTAL_TESTS"
echo "Passed: $PASSED_TESTS"
echo "Failed: $FAILED_TESTS"
echo "Success Rate: $(( PASSED_TESTS * 100 / TOTAL_TESTS ))%"
echo ""

if [ $FAILED_TESTS -eq 0 ]; then
    echo -e "${GREEN}🎉 All authentication tests passed!${NC}"
    EXIT_CODE=0
else
    echo -e "${RED}❌ Some authentication tests failed. Please review the errors above.${NC}"
    EXIT_CODE=1
fi

echo ""
echo "Test Summary:"
echo -e "$TEST_RESULTS"
echo ""
echo "Test completed at: $(date)"
echo "=================================================="

exit $EXIT_CODE