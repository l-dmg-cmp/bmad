#!/bin/bash

# E2E Developer Workflow Test Script
# Tests creating, updating, and searching for developers.

# Configuration
BASE_URL="http://localhost:8083"
API_BASE="$BASE_URL/api"
AUTH_BASE="$API_BASE/auth"
DEVELOPERS_BASE="$API_BASE/developers"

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
    echo "dev_$(date +%s)_$(shuf -i 1000-9999 -n 1)@example.com"
}

# Cleanup function
cleanup() {
    log_info "Cleaning up test data..."
    # No cleanup needed for this script
}

# Set up cleanup trap
trap cleanup EXIT

echo "=================================================="
echo "🚀 Starting E2E Developer Workflow Tests"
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
# PHASE 2: CREATE DEVELOPER PROFILE
# ================================================
echo ""
echo "📝 PHASE 2: Create Developer Profile"
echo "====================================="

log_info "Creating a new developer profile..."

CREATE_DEV_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -X POST \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $JWT_TOKEN" \
    -d '{
        "name": "John Doe",
        "hero": "A passionate software developer.",
        "bio": "A passionate software developer.",
        "location": "San Francisco",
        "profilePicture": "http://example.com/pic.jpg",
        "specialties": ["Java", "Spring Boot"]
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
# PHASE 3: UPDATE DEVELOPER PROFILE
# ================================================
echo ""
echo "🔄 PHASE 3: Update Developer Profile"
echo "====================================="

log_info "Updating the developer profile..."

UPDATE_DEV_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -X PUT \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $JWT_TOKEN" \
    -d '{
        "name": "Johnathan Doe",
        "hero": "Full Stack Engineer",
        "searchStatus": "ACTIVELY_LOOKING"
    }' \
    "$DEVELOPERS_BASE/$DEVELOPER_ID")

test_response "Update developer profile" "$UPDATE_DEV_RESPONSE" "200"

# ================================================
# PHASE 4: SEARCH & FILTER DEVELOPERS
# ================================================
echo ""
echo "🔍 PHASE 4: Search & Filter Developers"
echo "======================================="

log_info "Searching for developers by location..."

SEARCH_LOC_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -H "Authorization: Bearer $JWT_TOKEN" \
    "$DEVELOPERS_BASE?location=Francisco")

test_response "Search by location" "$SEARCH_LOC_RESPONSE" "200"

log_info "Searching for developers by specialty..."

SEARCH_SPEC_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -H "Authorization: Bearer $JWT_TOKEN" \
    "$DEVELOPERS_BASE?specialties=Java")

test_response "Search by specialty" "$SEARCH_SPEC_RESPONSE" "200"

log_info "Performing full-text search..."

FULL_TEXT_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -H "Authorization: Bearer $JWT_TOKEN" \
    "$DEVELOPERS_BASE/search?query=passionate")

test_response "Full-text search" "$FULL_TEXT_RESPONSE" "200"

# ================================================
# PHASE 5: GET DEVELOPER PROFILE
# ================================================
echo ""
echo "👀 PHASE 5: Get Developer Profile"
echo "=================================="

log_info "Getting developer profile by ID..."

GET_DEV_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -H "Authorization: Bearer $JWT_TOKEN" \
    "$DEVELOPERS_BASE/$DEVELOPER_ID")

GET_DEV_STATUS=$(echo "$GET_DEV_RESPONSE" | tail -n1)
GET_DEV_BODY=$(echo "$GET_DEV_RESPONSE" | head -n -1)

test_response "Get developer by ID" "$GET_DEV_RESPONSE" "200"

if [ "$GET_DEV_STATUS" = "200" ]; then
    test_json_key "Profile contains missing fields" "$GET_DEV_BODY" "missingFields"
    test_json_key "Profile contains specialties" "$GET_DEV_BODY" "specialties"
fi

# ================================================
# PHASE 6: LIST ALL DEVELOPERS
# ================================================
echo ""
echo "📋 PHASE 6: List All Developers"
echo "================================"

log_info "Getting all developers..."

LIST_DEV_RESPONSE=$(curl -s -w "\n%{http_code}" \
    -H "Authorization: Bearer $JWT_TOKEN" \
    "$DEVELOPERS_BASE")

test_response "List all developers" "$LIST_DEV_RESPONSE" "200"

# ================================================
# PHASE 7: FINAL REPORT
# ================================================
echo ""
echo "=================================================="
echo "📊 E2E Developer Workflow Test Results"
echo "=================================================="
echo "Total Tests: $TOTAL_TESTS"
echo "Passed: $PASSED_TESTS"
echo "Failed: $FAILED_TESTS"
echo "Success Rate: $(( PASSED_TESTS * 100 / TOTAL_TESTS ))%"
echo ""

if [ $FAILED_TESTS -eq 0 ]; then
    echo -e "${GREEN}🎉 All developer tests passed!${NC}"
    EXIT_CODE=0
else
    echo -e "${RED}❌ Some developer tests failed. Please review the errors above.${NC}"
    EXIT_CODE=1
fi

echo ""
echo "Test Summary:"
echo -e "$TEST_RESULTS"
echo ""
echo "Test completed at: $(date)"
echo "=================================================="

exit $EXIT_CODE