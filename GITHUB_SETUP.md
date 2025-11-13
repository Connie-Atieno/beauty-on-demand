# GitHub Repository Setup Guide

Follow these steps to create and push your Beauty On-Demand repository to GitHub.

## Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in the repository details:
   - **Repository name**: `beauty-on-demand`
   - **Description**: `On-demand beauty services platform - Uber for beauty salons and stylists`
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

## Step 2: Connect Local Repository to GitHub

After creating the repository on GitHub, you'll see instructions. Run these commands in your terminal:

```bash
cd C:\Users\Admin\beauty-on-demand

# Add the remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/beauty-on-demand.git

# Verify the remote was added
git remote -v
```

## Step 3: Push to GitHub

```bash
# Push to GitHub (main branch)
git branch -M main
git push -u origin main
```

If prompted for credentials:
- **Username**: Your GitHub username
- **Password**: Use a Personal Access Token (not your GitHub password)
  - See [GitHub Personal Access Token Guide](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token)

## Step 4: Verify

1. Go to your GitHub repository page
2. You should see all your files
3. Verify the README.md is displayed correctly

## Alternative: Using GitHub CLI

If you have GitHub CLI installed:

```bash
# Authenticate with GitHub
gh auth login

# Create repository and push
cd C:\Users\Admin\beauty-on-demand
gh repo create beauty-on-demand --public --source=. --remote=origin --push
```

## Additional Git Commands

### Check Status
```bash
git status
```

### View Commits
```bash
git log
```

### Create a New Branch
```bash
git checkout -b feature/new-feature
```

### Push a Branch
```bash
git push -u origin feature/new-feature
```

### Pull Latest Changes
```bash
git pull origin main
```

## Repository Structure on GitHub

Your repository should have the following structure:

```
beauty-on-demand/
├── .gitignore
├── .env.example
├── README.md
├── SETUP.md
├── QUICK_START.md
├── START_HERE.md
├── PROJECT_STRUCTURE.md
├── GITHUB_SETUP.md
├── package.json
├── server/
│   ├── index.js
│   ├── models/
│   ├── routes/
│   └── middleware/
└── client/
    ├── package.json
    ├── public/
    └── src/
```

## Next Steps

1. **Add a License**: Consider adding an MIT or Apache 2.0 license
2. **Add Topics**: Add topics like `beauty`, `on-demand`, `booking`, `react`, `nodejs`
3. **Enable Issues**: Enable GitHub Issues for bug tracking
4. **Set up GitHub Actions**: Add CI/CD workflows
5. **Add Collaborators**: Invite team members if working in a team

## Troubleshooting

### Authentication Issues
- Use Personal Access Token instead of password
- Set up SSH keys for easier authentication

### Push Rejected
```bash
# Pull latest changes first
git pull origin main --rebase

# Then push
git push origin main
```

### Large Files
- Make sure `.gitignore` includes `node_modules/`
- Don't commit `.env` files
- Use Git LFS for large files if needed

## Repository Settings

1. Go to repository **Settings**
2. Configure:
   - **Branches**: Set default branch protection rules
   - **Collaborators**: Add team members
   - **Webhooks**: Set up deployment webhooks
   - **Pages**: Enable GitHub Pages if needed

## Support

For GitHub-related issues:
- [GitHub Docs](https://docs.github.com)
- [GitHub Community](https://github.community)

Happy coding! 🚀
