#!/bin/bash
# Loads hand-written reference data via the import tool. Run from bin/:
#   cd bin && ./import-data.sh
DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR"

./import --table opportunitystage --input ../usr/data/opportunity_stage.csv
./import --table activitytype --input ../usr/data/activity_type.csv
./import --table activitystatus --input ../usr/data/activity_status.csv

# Sample data (customer must precede contact/opportunity; contact must precede activity)
./import --table customer --input ../usr/data/customer.csv
./import --table contact --input ../usr/data/contact.csv
./import --table opportunity --input ../usr/data/opportunity.csv
./import --table activity --input ../usr/data/activity.csv
