# E2E Test Scripts for Talent Marketplace API

This directory contains comprehensive End-to-End (E2E) test scripts for the Talent Marketplace API. These scripts test all endpoints and workflows to ensure the API is functioning correctly.

## Prerequisites

1. **Server Running**: Make sure the Spring Boot application is running on `http://localhost:8080`
   ```bash
   cd backend
   mvn spring-boot:run
   ```

2. **Dependencies**: The scripts use `curl` and standard bash utilities. Make sure you have:
   - `curl` (for HTTP requests)
   - `bash` (version 4.0+)
   - `grep`, `awk`, `sed` (standard Unix utilities)

3. **Database**: Ensure PostgreSQL is running and the database is properly configured

## Test Scripts

### Individual Test Scripts

1. **`test_auth.sh`** - Authentication workflow tests
   - User registration
   - User login
   - User logout
   - Token validation and blacklisting

2. **`test_developers.sh`** - Developer management tests
   - Create developer profile
   - Update developer profile
   - Search and filter developers
   - Full-text search
   - Profile completeness validation

3. **`test_businesses.sh`** - Business management tests
   - Create business profile
   - Update business profile
   - Notification settings
   - Visibility controls

4. **`test_messaging.sh`** - Messaging system tests
   - Create conversations
   - Send messages
   - List conversations
   - Retrieve message history

5. **`test_notifications.sh`** - Notification token management tests
   - Create notification tokens
   - Update tokens
   - Delete tokens
   - Platform support (iOS, Android, Web)

### Master Test Runner

**`run_all_tests.sh`** - Runs all test scripts in sequence and provides a comprehensive report

## Usage

### Running Individual Tests

Make scripts executable and run them:

```bash
# Make executable
chmod +x scripts/*.sh

# Run individual test
./scripts/test_auth.sh
./scripts/test_developers.sh
./scripts/test_businesses.sh
./scripts/test_messaging.sh
./scripts/test_notifications.sh
```

### Running All Tests

Use the master test runner:

```bash
chmod +x scripts/run_all_tests.sh
./scripts/run_all_tests.sh
```

## Test Output

Each script provides:

- **Colored output** with success/failure indicators
- **Detailed logging** of each test step
- **HTTP status code validation**
- **JSON response validation**
- **Comprehensive final report** with pass/fail statistics

### Output Example

```
🚀 Starting E2E Authentication Workflow Tests
==================================================
Base URL: http://localhost:8080
Timestamp: Mon Jan 13 10:30:00 2025

👤 PHASE 1: User Registration
==============================
[INFO] Registering a new user...
✅ User registration (Status: 200)
✅ Registration response contains token

🔐 PHASE 2: User Login
======================
[INFO] Logging in with the new user...
✅ User login (Status: 200)
✅ Login response contains token

📊 E2E Authentication Workflow Test Results
==================================================
Total Tests: 6
Passed: 6
Failed: 0
Success Rate: 100%

🎉 All authentication tests passed!
```

## Configuration

You can modify the base URL by editing the `BASE_URL` variable in each script:

```bash
BASE_URL="http://localhost:8080"
```

For different environments:
- Development: `http://localhost:8080`
- Staging: `https://staging-api.example.com`
- Production: `https://api.example.com`

## Test Data

The scripts automatically generate:
- **Unique email addresses** for each test run
- **Random tokens** for notification testing
- **Test content** for messages and profiles

No manual test data setup is required.

## Troubleshooting

### Common Issues

1. **Server not running**
   ```
   [ERROR] Server is not accessible at http://localhost:8080
   ```
   **Solution**: Start the Spring Boot application with `mvn spring-boot:run`

2. **Database connection issues**
   ```
   [ERROR] User registration (Expected: 200, Got: 500)
   ```
   **Solution**: Check PostgreSQL is running and database configuration is correct

3. **Port conflicts**
   **Solution**: Make sure port 8080 is available or update the `BASE_URL` in scripts

4. **Permission denied**
   ```
   bash: ./test_auth.sh: Permission denied
   ```
   **Solution**: Run `chmod +x scripts/*.sh` to make scripts executable

### Debugging

To debug failed tests:

1. Check the detailed error output in the script logs
2. Verify the server logs for any backend errors
3. Test individual endpoints manually with curl
4. Check database state and constraints

## Integration with CI/CD

These scripts can be integrated into CI/CD pipelines:

```yaml
# Example GitHub Actions step
- name: Run E2E Tests
  run: |
    # Start application
    mvn spring-boot:run &
    sleep 30  # Wait for startup
    
    # Run tests
    chmod +x scripts/run_all_tests.sh
    ./scripts/run_all_tests.sh
    
    # Stop application
    pkill -f "spring-boot:run"
```

## Contributing

When adding new endpoints or features:

1. Create corresponding test scripts
2. Follow the existing script structure and naming conventions
3. Add the new script to `run_all_tests.sh`
4. Update this README with the new test information

## Test Coverage

The current test suite covers:

- ✅ Authentication (register, login, logout)
- ✅ Developer CRUD operations
- ✅ Business CRUD operations
- ✅ Messaging system (conversations & messages)
- ✅ Notification token management
- ✅ Search and filtering
- ✅ Authorization and security
- ✅ Input validation
- ✅ Error handling

**Success Rate Target**: 100% of tests should pass for a healthy API.