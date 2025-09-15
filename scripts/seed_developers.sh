#!/bin/bash

# This script populates the database with 50 sample developer records.
# It sends POST requests to the developer registration API endpoint.

echo "Starting to seed developer data..."

# Array of possible specialties
SPECIALTIES=("Java" "React" "Python" "Go" "Cloud" "DevOps" "JavaScript" "TypeScript" "Angular" "Vue")

for i in {1..50}
do
  # Generate unique data for each developer
  FIRST_NAME="DeveloperFirstName_${i}"
  LAST_NAME="DeveloperLastName_${i}"
  EMAIL="developer${i}@example.com"
  PASSWORD="password123"
  BIO="This is the bio for developer ${i}. I am passionate about coding and building great software."
  PROFILE_PICTURE_URL="https://i.pravatar.cc/150?u=developer${i}"
  LINKEDIN_URL="https://linkedin.com/in/developer${i}"
  GITHUB_URL="https://github.com/developer${i}"
  PERSONAL_WEBSITE_URL="https://developer${i}.com"
  YEARS_OF_EXPERIENCE=$(( ( RANDOM % 15 ) + 1 ))

  # Randomly select a specialty from the array
  SELECTED_SPECIALTY=${SPECIALTIES[$RANDOM % ${#SPECIALTIES[@]} ]}

  # Construct the JSON payload
  JSON_PAYLOAD=$(cat <<EOF
{
  "userType": "DEVELOPER",
  "firstName": "${FIRST_NAME}",
  "lastName": "${LAST_NAME}",
  "email": "${EMAIL}",
  "password": "${PASSWORD}",
  "passwordConfirmation": "${PASSWORD}",
  "bio": "${BIO}",
  "profilePictureUrl": "${PROFILE_PICTURE_URL}",
  "linkedinUrl": "${LINKEDIN_URL}",
  "githubUrl": "${GITHUB_URL}",
  "personalWebsiteUrl": "${PERSONAL_WEBSITE_URL}",
  "specialties": ["${SELECTED_SPECIALTY}"],
  "yearsOfExperience": ${YEARS_OF_EXPERIENCE}
}
EOF
)

  # Send the POST request using curl
  echo "Creating developer ${i}..."
  curl -X POST -H "Content-Type: application/json" -d "${JSON_PAYLOAD}" http://localhost:8083/api/auth/register

  # Add a newline for better output readability
  echo ""
done

echo "Finished seeding 50 developer records."