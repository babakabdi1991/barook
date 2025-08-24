#!/bin/bash

echo "Building Todo App..."

# Install dependencies
echo "Installing dependencies..."
pnpm install

# Run tests
echo "Running tests..."
pnpm test:run

# Build the application
echo "Building application..."
pnpm build

echo "Build completed successfully!"
