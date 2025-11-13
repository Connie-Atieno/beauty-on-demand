#!/bin/bash

# GitHub Setup Script for Beauty On-Demand
# This script helps you set up and push to GitHub

echo "========================================"
echo "Beauty On-Demand - GitHub Setup"
echo "========================================"
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "✗ Git is not installed. Please install Git first."
    exit 1
fi

echo "✓ Git is installed: $(git --version)"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "✗ Error: package.json not found. Please run this script from the beauty-on-demand directory."
    exit 1
fi

echo "✓ Current directory: $(pwd)"
echo ""

# Initialize git repository if not already initialized
if [ ! -d ".git" ]; then
    echo "Initializing git repository..."
    git init
    echo "✓ Git repository initialized"
else
    echo "✓ Git repository already initialized"
fi

# Check git status
echo ""
echo "Checking git status..."
git status

# Add all files
echo ""
echo "Adding all files to git..."
git add .

# Check if there are changes to commit
if [ -n "$(git status --porcelain)" ]; then
    echo "Committing changes..."
    git commit -m "Initial commit: Beauty On-Demand platform with full-stack implementation"
    echo "✓ Changes committed"
else
    echo "✓ No changes to commit"
fi

# Check if remote is already set
if [ -n "$(git remote -v)" ]; then
    echo ""
    echo "Current remote repositories:"
    git remote -v
else
    echo ""
    echo "No remote repository configured."
    echo ""
    echo "To connect to GitHub:"
    echo "1. Create a repository on GitHub (https://github.com/new)"
    echo "2. Run the following commands:"
    echo "   git remote add origin https://github.com/YOUR_USERNAME/beauty-on-demand.git"
    echo "   git branch -M main"
    echo "   git push -u origin main"
    echo ""
fi

echo ""
echo "========================================"
echo "Setup Complete!"
echo "========================================"
echo ""
echo "Next steps:"
echo "1. Create a repository on GitHub"
echo "2. Add the remote: git remote add origin https://github.com/YOUR_USERNAME/beauty-on-demand.git"
echo "3. Push to GitHub: git push -u origin main"
echo ""
echo "For detailed instructions, see GITHUB_SETUP.md"
echo ""

