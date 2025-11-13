# GitHub Setup Script for Beauty On-Demand
# This script helps you set up and push to GitHub

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Beauty On-Demand - GitHub Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if git is installed
try {
    $gitVersion = git --version
    Write-Host "✓ Git is installed: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Git is not installed. Please install Git first." -ForegroundColor Red
    exit 1
}

# Check if we're in the right directory
if (-not (Test-Path "package.json")) {
    Write-Host "✗ Error: package.json not found. Please run this script from the beauty-on-demand directory." -ForegroundColor Red
    exit 1
}

Write-Host "✓ Current directory: $(Get-Location)" -ForegroundColor Green
Write-Host ""

# Initialize git repository if not already initialized
if (-not (Test-Path ".git")) {
    Write-Host "Initializing git repository..." -ForegroundColor Yellow
    git init
    Write-Host "✓ Git repository initialized" -ForegroundColor Green
} else {
    Write-Host "✓ Git repository already initialized" -ForegroundColor Green
}

# Check git status
Write-Host ""
Write-Host "Checking git status..." -ForegroundColor Yellow
git status

# Add all files
Write-Host ""
Write-Host "Adding all files to git..." -ForegroundColor Yellow
git add .

# Check if there are changes to commit
$status = git status --porcelain
if ($status) {
    Write-Host "Committing changes..." -ForegroundColor Yellow
    git commit -m "Initial commit: Beauty On-Demand platform with full-stack implementation"
    Write-Host "✓ Changes committed" -ForegroundColor Green
} else {
    Write-Host "✓ No changes to commit" -ForegroundColor Green
}

# Check if remote is already set
$remote = git remote -v
if ($remote) {
    Write-Host ""
    Write-Host "Current remote repositories:" -ForegroundColor Yellow
    git remote -v
} else {
    Write-Host ""
    Write-Host "No remote repository configured." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "To connect to GitHub:" -ForegroundColor Cyan
    Write-Host "1. Create a repository on GitHub (https://github.com/new)" -ForegroundColor White
    Write-Host "2. Run the following commands:" -ForegroundColor White
    Write-Host "   git remote add origin https://github.com/YOUR_USERNAME/beauty-on-demand.git" -ForegroundColor Gray
    Write-Host "   git branch -M main" -ForegroundColor Gray
    Write-Host "   git push -u origin main" -ForegroundColor Gray
    Write-Host ""
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Setup Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Create a repository on GitHub" -ForegroundColor White
Write-Host "2. Add the remote: git remote add origin https://github.com/YOUR_USERNAME/beauty-on-demand.git" -ForegroundColor White
Write-Host "3. Push to GitHub: git push -u origin main" -ForegroundColor White
Write-Host ""
Write-Host "For detailed instructions, see GITHUB_SETUP.md" -ForegroundColor Cyan
Write-Host ""

