#!/bin/bash
# Quick script to create TypeScript tutorial directories
# Run this if you need to create directories manually

directories=("src" "dist" "examples" "exercises")

echo "Creating directories..."

for dir in "${directories[@]}"; do
    if [ ! -d "$dir" ]; then
        mkdir -p "$dir"
        echo "✓ Created: $dir"
    else
        echo "✓ Already exists: $dir"
    fi
done

echo ""
echo "Done!"

