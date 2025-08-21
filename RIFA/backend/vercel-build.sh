#!/bin/bash

# Build script for Vercel deployment
echo "🚀 Starting Vercel build..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Generate Prisma client
echo "🔧 Generating Prisma client..."
npx prisma generate

# Build the application
echo "🏗️ Building application..."
npm run build

# Create Vercel output directory
echo "📁 Creating Vercel output directory..."
mkdir -p .vercel/output/functions/api

# Copy built files
echo "📋 Copying built files..."
cp -r dist/* .vercel/output/functions/api/

# Copy package.json for dependencies
echo "📄 Copying package.json..."
cp package.json .vercel/output/functions/api/

# Copy Prisma files
echo "🗄️ Copying Prisma files..."
cp -r prisma .vercel/output/functions/api/

echo "✅ Vercel build completed successfully!"
