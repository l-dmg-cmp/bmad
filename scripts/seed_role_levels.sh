#!/bin/bash

# This script populates the database with a predefined list of role levels.
# It sends POST requests to the role level API endpoint.

echo "Starting to seed role level data..."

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

# Array of role levels to be added
ROLE_LEVELS=(
    "Intern" "Junior" "Mid-Level" "Senior" "Lead" "Principal" "Architect" "Director"
)

# Fetch existing role levels to avoid creating duplicates
EXISTING_ROLE_LEVELS=$(curl -s -X GET -H "Authorization: Bearer ${JWT_TOKEN}" http://localhost:8083/api/role-levels | jq -r '.[].name')

for role_level in "${ROLE_LEVELS[@]}"
do
  if echo "${EXISTING_ROLE_LEVELS}" | grep -q "^${role_level}$"; then
    echo "Role level '${role_level}' already exists. Skipping."
  else
    # Construct the JSON payload
    JSON_PAYLOAD=$(cat <<EOF
{
  "name": "${role_level}"
}
EOF
)

    # Send the POST request using curl
    echo "Creating role level: ${role_level}..."
    curl -X POST -H "Content-Type: application/json" -H "Authorization: Bearer ${JWT_TOKEN}" -d "${JSON_PAYLOAD}" http://localhost:8083/api/role-levels

    # Add a newline for better output readability
    echo ""
  fi
done

echo "Finished seeding role level records."