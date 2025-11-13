# Git Commands for Beauty On-Demand

## Step-by-Step Commands to Push to GitHub

### Step 1: Add All Files to Git
```powershell
cd C:\Users\Admin\beauty-on-demand
git add -A
```

### Step 2: Check Status
```powershell
git status
```

### Step 3: Commit Files
```powershell
git commit -m "Initial commit: Beauty On-Demand platform - Full-stack application with React, Node.js, Express, MongoDB"
```

### Step 4: Add Remote Repository
```powershell
git remote add origin https://github.com/Connie-Atieno/beauty-on-demand.git
```

### Step 5: Set Main Branch
```powershell
git branch -M main
```

### Step 6: Push to GitHub
```powershell
git push -u origin main
```

## One-Line Commands (If Files Are Ready)

### Complete Setup (All in One)
```powershell
cd C:\Users\Admin\beauty-on-demand; git add -A; git commit -m "Initial commit: Beauty On-Demand platform"; git remote add origin https://github.com/Connie-Atieno/beauty-on-demand.git; git branch -M main; git push -u origin main
```

### Alternative: Step by Step
```powershell
# 1. Navigate and add files
cd C:\Users\Admin\beauty-on-demand
git add .

# 2. Commit
git commit -m "Initial commit: Beauty On-Demand platform"

# 3. Add remote (if not already added)
git remote add origin https://github.com/Connie-Atieno/beauty-on-demand.git

# 4. Push
git push -u origin main
```

## Troubleshooting Commands

### If Remote Already Exists
```powershell
git remote remove origin
git remote add origin https://github.com/Connie-Atieno/beauty-on-demand.git
```

### If Files Are Not Tracked
```powershell
git add -A
git status
git commit -m "Initial commit"
```

### Check What's Going to Be Committed
```powershell
git status
git diff --cached
```

### Verify Remote
```powershell
git remote -v
```

## Quick Reference

| Command | Description |
|---------|-------------|
| `git add -A` | Add all files to staging |
| `git status` | Check status of files |
| `git commit -m "message"` | Commit changes |
| `git remote add origin URL` | Add remote repository |
| `git branch -M main` | Rename branch to main |
| `git push -u origin main` | Push to GitHub |
| `git log --oneline` | View commit history |
| `git remote -v` | View remote repositories |

## Your Repository Details

- **GitHub URL**: https://github.com/Connie-Atieno/beauty-on-demand.git
- **Name**: Connie-Atieno
- **Email**: atieno46@gmail.com
- **Branch**: main

## Authentication

When pushing, you'll need:
- **Username**: Connie-Atieno (your GitHub username)
- **Password**: Personal Access Token (not your GitHub password)

Create token at: https://github.com/settings/tokens
- Select scopes: `repo` and `workflow`

