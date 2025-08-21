#!/bin/bash

# Build script for Render deployment
echo "🚀 Starting Render build..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Install NestJS CLI globally for this build
echo "🔧 Installing NestJS CLI..."
npm install -g @nestjs/cli

# Generate Prisma client
echo "🗄️ Generating Prisma client..."
npx prisma generate

# Build the application
echo "🏗️ Building application..."
nest build

echo "✅ Render build completed successfully!"
