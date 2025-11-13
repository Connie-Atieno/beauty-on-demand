# PowerShell script to set up Beauty On-Demand repository for GitHub

Write-Host "Setting up Beauty On-Demand repository for GitHub..." -ForegroundColor Green

# Check if git is initialized
if (-not (Test-Path .git)) {
    Write-Host "Initializing Git repository..." -ForegroundColor Yellow
    git init
}

# Check if .gitignore exists
if (-not (Test-Path .gitignore)) {
    Write-Host "Creating .gitignore file..." -ForegroundColor Yellow
    @"
# Dependencies
node_modules/
client/node_modules/
/.pnp
.pnp.js

# Testing
/coverage
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Production
/build
/client/build
/dist

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local
client/.env
client/.env.local

# IDE
.vscode/
.idea/
*.swp
*.swo
*~
.DS_Store

# OS
.DS_Store
.DS_Store?
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Thumbs.db

# Logs
logs
*.log

# Optional npm cache directory
.npm

# Optional eslint cache
.eslintcache

# Optional REPL history
.node_repl_history

# Output of 'npm pack'
*.tgz

# Yarn Integrity file
.yarn-integrity

# parcel-bundler cache
.cache
.parcel-cache

# Next.js
.next

# Nuxt.js
.nuxt

# Storybook build outputs
.out
.storybook-out

# Temporary folders
tmp/
temp/
"@ | Out-File -FilePath .gitignore -Encoding UTF8
}

# Stage all files
Write-Host "Staging all files..." -ForegroundColor Yellow
git add .

# Check git status
Write-Host "`nGit Status:" -ForegroundColor Cyan
git status --short

# Count files to be committed
$filesCount = (git status --short | Measure-Object -Line).Lines
Write-Host "`nTotal files to be committed: $filesCount" -ForegroundColor Green

# Prompt for commit
Write-Host "`nNext steps:" -ForegroundColor Yellow
Write-Host "1. Review the files above" -ForegroundColor White
Write-Host "2. Commit files: git commit -m 'Initial commit: Beauty On-Demand platform'" -ForegroundColor White
Write-Host "3. Create repository on GitHub (see GITHUB_SETUP.md)" -ForegroundColor White
Write-Host "4. Add remote: git remote add origin https://github.com/YOUR_USERNAME/beauty-on-demand.git" -ForegroundColor White
Write-Host "5. Push to GitHub: git push -u origin main" -ForegroundColor White

Write-Host "`nSetup complete! Check GITHUB_SETUP.md for detailed instructions." -ForegroundColor Green

