#!/bin/bash

# Master E2E Test Runner
# Runs all individual test scripts and provides a comprehensive report

# Configuration
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BASE_URL="http://localhost:8083"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
BOLD='\033[1m'
NC='\033[0m' # No Color

# Test results
TOTAL_SUITES=0
PASSED_SUITES=0
FAILED_SUITES=0
SUITE_RESULTS=""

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

# Function to run a test suite
run_test_suite() {
    local suite_name="$1"
    local script_path="$2"
    
    TOTAL_SUITES=$((TOTAL_SUITES + 1))
    
    log_header "Running $suite_name Test Suite..."
    echo "Script: $script_path"
    echo ""
    
    if [ ! -f "$script_path" ]; then
        log_error "Test script not found: $script_path"
        FAILED_SUITES=$((FAILED_SUITES + 1))
        SUITE_RESULTS+="\n❌ $suite_name - Script not found"
        return 1
    fi
    
    # Make script executable
    chmod +x "$script_path"
    
    # Run the test script
    if bash "$script_path"; then
        log_success "$suite_name test suite PASSED"
        PASSED_SUITES=$((PASSED_SUITES + 1))
        SUITE_RESULTS+="\n✅ $suite_name - All tests passed"
        return 0
    else
        log_error "$suite_name test suite FAILED"
        FAILED_SUITES=$((FAILED_SUITES + 1))
        SUITE_RESULTS+="\n❌ $suite_name - Some tests failed"
        return 1
    fi
}

# Function to check if server is running
check_server() {
    log_info "Checking if server is running at $BASE_URL..."
    
    if curl -s --max-time 5 "$BASE_URL/actuator/health" > /dev/null 2>&1 || \
       curl -s --max-time 5 "$BASE_URL" > /dev/null 2>&1; then
        log_success "Server is running and accessible"
        return 0
    else
        log_error "Server is not accessible at $BASE_URL"
        log_warning "Please make sure the Spring Boot application is running"
        return 1
    fi
}

# Function to wait for user confirmation
wait_for_confirmation() {
    echo ""
    read -p "Press Enter to continue with the tests, or Ctrl+C to cancel..."
    echo ""
}

# Main execution
echo "=============================================================="
echo "🚀 Talent Marketplace API - E2E Test Suite Runner"
echo "=============================================================="
echo "Base URL: $BASE_URL"
echo "Test Scripts Directory: $SCRIPT_DIR"
echo "Timestamp: $(date)"
echo ""

# Check server availability
if ! check_server; then
    echo ""
    log_warning "The server doesn't appear to be running."
    log_info "To start the server, run: mvn spring-boot:run"
    echo ""
    wait_for_confirmation
fi

echo ""
log_header "Starting E2E Test Execution..."
echo ""

# Define test suites in execution order
declare -a TEST_SUITES=(
    "Messaging System:$SCRIPT_DIR/test_messaging.sh"
    "Authentication:$SCRIPT_DIR/test_auth.sh"
    "Developer Management:$SCRIPT_DIR/test_developers.sh"
    "Business Management:$SCRIPT_DIR/test_businesses.sh"
    "Business Search:$SCRIPT_DIR/test_business_search.sh"
    "Notification Tokens:$SCRIPT_DIR/test_notifications.sh"
    "Notification Settings:$SCRIPT_DIR/test_notification_settings.sh"
    "Admin Functionalities:$SCRIPT_DIR/test_admin.sh"
    "Advanced Admin Functionalities:$SCRIPT_DIR/test_admin_advanced.sh"
)

# Run each test suite
for suite_info in "${TEST_SUITES[@]}"; do
    IFS=':' read -r suite_name script_path <<< "$suite_info"
    
    echo "=============================================================="
    run_test_suite "$suite_name" "$script_path"
    echo "=============================================================="
    echo ""
    
    # Add a small delay between test suites
    sleep 2
done

# Final report
echo ""
echo "=============================================================="
log_header "📊 E2E Test Suite Execution Summary"
echo "=============================================================="
echo "Total Test Suites: $TOTAL_SUITES"
echo "Passed: $PASSED_SUITES"
echo "Failed: $FAILED_SUITES"
echo "Success Rate: $(( PASSED_SUITES * 100 / TOTAL_SUITES ))%"
echo ""

if [ $FAILED_SUITES -eq 0 ]; then
    log_success "🎉 ALL TEST SUITES PASSED!"
    echo ""
    echo "✨ The Talent Marketplace API is working correctly!"
    echo "All endpoints are functional and properly secured."
    EXIT_CODE=0
else
    log_error "❌ SOME TEST SUITES FAILED"
    echo ""
    echo "Please review the failed tests above and fix any issues."
    EXIT_CODE=1
fi

echo ""
echo "Test Suite Results:"
echo -e "$SUITE_RESULTS"
echo ""
echo "Execution completed at: $(date)"
echo "=============================================================="

exit $EXIT_CODE