#!/bin/bash

# This script populates the database with 50 sample business records.
# It sends POST requests to the business registration API endpoint.

echo "Starting to seed business data..."

for i in {1..50}
do
  # Generate unique data for each business
  COMPANY_NAME="BusinessCorp_${i}"
  EMAIL="contact${i}@biz.example.com"
  PASSWORD="password123"
  BIO="This is the bio for TechCorp ${i}. We are a leading company in the tech industry, always looking for talented developers."
  COMPANY_WEBSITE_URL="https://techcorp${i}.com"
  PROFILE_PICTURE_URL="https://i.pravatar.cc/150?u=business${i}"

  # Construct the JSON payload
  JSON_PAYLOAD=$(cat <<EOF
{
  "userType": "BUSINESS",
  "companyName": "${COMPANY_NAME}",
  "email": "${EMAIL}",
  "password": "${PASSWORD}",
  "passwordConfirmation": "${PASSWORD}",
  "bio": "${BIO}",
  "companyWebsiteUrl": "${COMPANY_WEBSITE_URL}",
  "profilePictureUrl": "${PROFILE_PICTURE_URL}"
}
EOF
)

  # Send the POST request using curl
  echo "Creating business ${i}..."
  curl -X POST -H "Content-Type: application/json" -d "${JSON_PAYLOAD}" http://localhost:8083/api/auth/register

  # Add a newline for better output readability
  echo ""
done

echo "Finished seeding 50 business records."