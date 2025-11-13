# Create GitHub Repository - Step by Step Guide

Follow these steps to create a GitHub repository for your Beauty On-Demand project.

## Option 1: Using GitHub Web Interface (Recommended)

### Step 1: Create Repository on GitHub

1. **Go to GitHub**
   - Visit [https://github.com](https://github.com)
   - Sign in to your account

2. **Create New Repository**
   - Click the **"+"** icon in the top right corner
   - Select **"New repository"**

3. **Repository Settings**
   - **Repository name**: `beauty-on-demand`
   - **Description**: `On-demand beauty services platform - Uber for beauty salons and stylists`
   - **Visibility**: 
     - Choose **Public** (visible to everyone)
     - Or **Private** (only you can see it)
   - **Important**: 
     - ❌ DO NOT check "Initialize this repository with a README"
     - ❌ DO NOT check "Add .gitignore"
     - ❌ DO NOT check "Choose a license"
   - (We already have these files)

4. **Click "Create repository"**

### Step 2: Connect Local Repository to GitHub

After creating the repository, GitHub will show you instructions. Run these commands in PowerShell:

```powershell
# Navigate to your project directory
cd C:\Users\Admin\beauty-on-demand

# Add the remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/beauty-on-demand.git

# Verify the remote was added
git remote -v
```

### Step 3: Push to GitHub

```powershell
# Make sure you're on the main branch
git branch -M main

# Push to GitHub
git push -u origin main
```

**If prompted for credentials:**
- **Username**: Your GitHub username
- **Password**: Use a **Personal Access Token** (not your GitHub password)
  - See instructions below for creating a token

### Step 4: Verify

1. Go to your GitHub repository page
2. You should see all your files
3. Verify the README.md is displayed correctly

## Option 2: Using GitHub CLI

If you have GitHub CLI installed:

### Step 1: Install GitHub CLI (if not installed)

Download from: [https://cli.github.com](https://cli.github.com)

### Step 2: Authenticate

```powershell
gh auth login
```

Follow the prompts to authenticate.

### Step 3: Create Repository and Push

```powershell
# Navigate to your project directory
cd C:\Users\Admin\beauty-on-demand

# Create repository and push (public)
gh repo create beauty-on-demand --public --source=. --remote=origin --push

# Or create private repository
gh repo create beauty-on-demand --private --source=. --remote=origin --push
```

## Creating a Personal Access Token

Since GitHub no longer accepts passwords for Git operations, you need a Personal Access Token:

### Step 1: Create Token

1. Go to GitHub Settings
   - Click your profile picture → **Settings**
   - Or visit: [https://github.com/settings/tokens](https://github.com/settings/tokens)

2. **Developer settings**
   - Click **"Developer settings"** (left sidebar)
   - Click **"Personal access tokens"**
   - Click **"Tokens (classic)"**
   - Click **"Generate new token"**
   - Click **"Generate new token (classic)"**

3. **Token Settings**
   - **Note**: `Beauty On-Demand Repository`
   - **Expiration**: Choose expiration (e.g., 90 days or No expiration)
   - **Scopes**: Check these boxes:
     - ✅ `repo` (Full control of private repositories)
     - ✅ `workflow` (Update GitHub Action workflows)

4. **Generate Token**
   - Click **"Generate token"** at the bottom
   - **Copy the token immediately** (you won't see it again!)

### Step 2: Use Token

When pushing to GitHub and prompted for password:
- **Username**: Your GitHub username
- **Password**: Paste the Personal Access Token

## Quick Commands Reference

```powershell
# Check git status
git status

# Add all files
git add .

# Commit changes
git commit -m "Your commit message"

# Push to GitHub
git push origin main

# Pull latest changes
git pull origin main

# View remote repositories
git remote -v

# Remove remote (if needed)
git remote remove origin

# Add remote
git remote add origin https://github.com/YOUR_USERNAME/beauty-on-demand.git
```

## Troubleshooting

### Authentication Failed
- Make sure you're using a Personal Access Token, not your password
- Check if the token has the correct permissions
- Try using SSH instead of HTTPS

### Push Rejected
```powershell
# Pull latest changes first
git pull origin main --rebase

# Then push
git push origin main
```

### Remote Already Exists
```powershell
# Remove existing remote
git remote remove origin

# Add new remote
git remote add origin https://github.com/YOUR_USERNAME/beauty-on-demand.git
```

### Large Files
- Make sure `.gitignore` includes `node_modules/`
- Don't commit `.env` files
- Check file sizes before committing

## Repository Settings

After creating the repository, configure these settings:

1. **Repository Settings** (GitHub web interface)
   - Go to repository → **Settings**
   - Configure:
     - **Branches**: Set default branch protection rules
     - **Collaborators**: Add team members
     - **Webhooks**: Set up deployment webhooks
     - **Pages**: Enable GitHub Pages if needed

2. **Repository Topics**
   - Add topics: `beauty`, `on-demand`, `booking`, `react`, `nodejs`, `mongodb`

3. **Repository Description**
   - Update description if needed
   - Add a website URL if you have one

## Next Steps

1. ✅ Repository created on GitHub
2. ✅ Code pushed to GitHub
3. 📝 Add a license (MIT, Apache 2.0, etc.)
4. 🏷️ Add repository topics
5. 👥 Invite collaborators (if working in a team)
6. 🔔 Set up GitHub Actions for CI/CD
7. 📊 Enable GitHub Insights

## Support

For GitHub-related issues:
- [GitHub Docs](https://docs.github.com)
- [GitHub Community](https://github.community)
- [GitHub Support](https://support.github.com)

Happy coding! 🚀

