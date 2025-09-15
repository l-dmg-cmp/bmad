#!/bin/bash

# This script creates an admin user.

echo "Creating admin user..."

curl -X POST -H "Content-Type: application/json" -d '{
  "email": "admin@talent.com",
  "password": "password",
  "passwordConfirmation": "password",
  "userType": "ADMIN"
}' http://localhost:8083/api/auth/register

echo "Admin user created."