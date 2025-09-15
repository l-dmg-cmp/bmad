#!/bin/bash

# This script populates the database with 50 sample developer records.
# It sends POST requests to the developer registration API endpoint.

echo "Starting to seed developer data..."

# Arrays for generating varied developer data
LOCATIONS=("New York, USA" "London, UK" "Berlin, Germany" "Tokyo, Japan" "Sydney, Australia")
ROLE_LEVELS=("Intern" "Junior" "Mid-Level" "Senior" "Lead" "Principal" "Architect" "Director")
ROLE_TYPES=("Full-time" "Part-time" "Contract" "Freelance" "Internship")
SEARCH_STATUSES=("OPEN" "INVISIBLE" "ACTIVELY_LOOKING" "NOT_INTERESTED")
SPECIALTIES=("Java" "Python" "React" "Vue.js" "Angular" "Go" "Ruby" "AWS" "Azure" "GCP" "Kubernetes" "Terraform")

for i in {1..50}
do
  # Generate unique data for each developer
  FIRST_NAME="DeveloperFirstName_${i}"
  LAST_NAME="DeveloperLastName_${i}"
  EMAIL="developer${i}@dev.example.com"
  PASSWORD="password123"
  BIO="This is the bio for developer ${i}. A passionate coder building great software."
  PROFILE_PICTURE_URL="https://i.pravatar.cc/150?u=developer${i}"
  LINKEDIN_URL="https://linkedin.com/in/developer${i}"
  GITHUB_URL="https://github.com/developer${i}"
  PERSONAL_WEBSITE_URL="https://developer${i}.com"
  YEARS_OF_EXPERIENCE=$(( ( RANDOM % 15 ) + 1 ))

  # Randomly select values from the arrays
  SELECTED_LOCATION=${LOCATIONS[$RANDOM % ${#LOCATIONS[@]}]}
  SELECTED_ROLE_LEVEL=${ROLE_LEVELS[$RANDOM % ${#ROLE_LEVELS[@]}]}
  SELECTED_ROLE_TYPE=${ROLE_TYPES[$RANDOM % ${#ROLE_TYPES[@]}]}
  SELECTED_SEARCH_STATUS=${SEARCH_STATUSES[$RANDOM % ${#SEARCH_STATUSES[@]}]}
  # Select 1 to 3 random specialties
  NUM_SPECIALTIES=$(( ( RANDOM % 3 ) + 1 ))
  SELECTED_SPECIALTIES=()
  for ((j=0; j<NUM_SPECIALTIES; j++)); do
    SELECTED_SPECIALTIES+=("\"${SPECIALTIES[$RANDOM % ${#SPECIALTIES[@]}]}\"")
  done
  SPECIALTIES_JSON=$(IFS=,; echo "[${SELECTED_SPECIALTIES[*]}]")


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
  "yearsOfExperience": ${YEARS_OF_EXPERIENCE},
  "location": "${SELECTED_LOCATION}",
  "roleLevel": "${SELECTED_ROLE_LEVEL}",
  "roleType": "${SELECTED_ROLE_TYPE}",
  "searchStatus": "${SELECTED_SEARCH_STATUS}",
  "specialties": ${SPECIALTIES_JSON}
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