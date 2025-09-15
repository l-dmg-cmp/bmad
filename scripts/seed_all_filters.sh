#!/bin/bash

# This script runs all the filter seeding scripts in sequence.

echo "Starting to seed all filter data..."

# Run the individual seeding scripts
./scripts/seed_specialties.sh
./scripts/seed_role_levels.sh
./scripts/seed_role_types.sh

echo "Finished seeding all filter data."