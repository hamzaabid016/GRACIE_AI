#!/bin/bash
set -e

# This script runs during PostgreSQL initialization
# Add Docker network access to pg_hba.conf

echo "Setting up pg_hba.conf for Docker network access..."

# Add entries for Docker networks
cat >> "$PGDATA/pg_hba.conf" << EOF

# Docker network access
host    all             all             172.16.0.0/12           trust
host    all             all             10.0.0.0/8              trust
host    all             all             192.168.0.0/16          trust
EOF

echo "pg_hba.conf updated successfully"