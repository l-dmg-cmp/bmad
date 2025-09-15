#!/bin/bash

# This script populates the database with a predefined list of role types.
# It sends POST requests to the role type API endpoint.

echo "Starting to seed role type data..."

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

# Array of role types to be added
ROLE_TYPES=(
    "Full-time" "Part-time" "Contract" "Freelance" "Internship"
)

for role_type in "${ROLE_TYPES[@]}"
do
  # Construct the JSON payload
  JSON_PAYLOAD=$(cat <<EOF
{
  "name": "${role_type}"
}
EOF
)

  # Send the POST request using curl
  echo "Creating role type: ${role_type}..."
  curl -X POST -H "Content-Type: application/json" -H "Authorization: Bearer ${JWT_TOKEN}" -d "${JSON_PAYLOAD}" http://localhost:8083/api/role-types

  # Add a newline for better output readability
  echo ""
done

echo "Finished seeding role type records."