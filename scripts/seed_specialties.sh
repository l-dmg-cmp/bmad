#!/bin/bash

# This script populates the database with a predefined list of specialties.
# It sends POST requests to the specialty API endpoint.

echo "Starting to seed specialty data..."

# Get the JWT token for an admin user
# Replace with the actual credentials and login endpoint if different

# Get the JWT token for an admin user
# Replace with the actual credentials and login endpoint if different
JWT_TOKEN=$(curl -s -X POST -H "Content-Type: application/json" -d '{"email": "admin@talent.com", "password": "password"}' http://localhost:8083/api/auth/login | sed -n 's/.*"token":"\([^"]*\)".*/\1/p')

if [ -z "$JWT_TOKEN" ]; then
    echo "Failed to get JWT token. Exiting."
    exit 1
fi

echo "Retrieved JWT token."

# Array of specialties to be added
SPECIALTIES=(
    "Frontend" "Backend" "Full-Stack" "DevOps" "Data Science"
    "Mobile" "QA/Testing" "UI/UX Design" "Product Management"
    "Java" "Python" "JavaScript" "C++" "Ruby" "Go"
    "AWS" "Azure" "GCP" "Kubernetes" "Terraform" "Docker"
)

for specialty in "${SPECIALTIES[@]}"
do
  # Construct the JSON payload
  JSON_PAYLOAD=$(cat <<EOF
{
  "name": "${specialty}"
}
EOF
)

  # Send the POST request using curl
  echo "Creating specialty: ${specialty}..."
  curl -X POST -H "Content-Type: application/json" -H "Authorization: Bearer ${JWT_TOKEN}" -d "${JSON_PAYLOAD}" http://localhost:8083/api/specialties

  # Add a newline for better output readability
  echo ""
done

echo "Finished seeding specialty records."