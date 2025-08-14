# Git Workflow Guide

## Repository Setup ✅ Complete

Your repository is now initialized with:
- **Main branch**: `main` (modern default)
- **Initial commit**: All code committed with descriptive message
- **Proper .gitignore**: Excludes unnecessary files (node_modules, logs, etc.)

## Daily Git Workflow

### 1. **Check Status Before Working**
```bash
git status
git log --oneline -5  # See recent commits
```

### 2. **Create Feature Branches**
```bash
# For new features
git checkout -b feature/user-profile-page
git checkout -b feature/advanced-search
git checkout -b feature/bulk-import

# For bug fixes
git checkout -b fix/asset-assignment-bug
git checkout -b hotfix/login-redirect

# For UI improvements
git checkout -b ui/improve-mobile-responsive
git checkout -b ui/dark-mode-fixes
```

### 3. **Regular Commits (Recommended)**
```bash
# Add specific files
git add src/components/new-component.tsx
git add src/pages/new-page.tsx

# Or add all changes
git add .

# Commit with descriptive message
git commit -m "feat: add user profile editing functionality

- Add profile form with validation
- Implement avatar upload
- Add save/cancel actions
- Include success/error notifications

🤖 Generated with [Claude Code](https://claude.ai/code)

Co-Authored-By: Claude <noreply@anthropic.com>"
```

### 4. **Push Changes**
```bash
# Push new branch to remote
git push -u origin feature/user-profile-page

# Push updates to existing branch
git push
```

## Commit Message Convention

### **Format:**
```
type: brief description

- Detailed point 1
- Detailed point 2
- Detailed point 3

🤖 Generated with [Claude Code](https://claude.ai/code)

Co-Authored-By: Claude <noreply@anthropic.com>
```

### **Types:**
- `feat:` - New feature
- `fix:` - Bug fix
- `ui:` - UI/UX improvements
- `refactor:` - Code restructuring
- `docs:` - Documentation
- `test:` - Testing
- `chore:` - Maintenance

### **Examples:**
```bash
git commit -m "feat: implement assign asset wizard

- Add 3-step wizard flow (device → user → details)
- Implement progressive disclosure pattern
- Add visual selection indicators
- Include form validation and error handling

🤖 Generated with [Claude Code](https://claude.ai/code)

Co-Authored-By: Claude <noreply@anthropic.com>"
```

## Branch Management

### **Branch Types:**
- `main` - Production-ready code
- `develop` - Development integration (optional)
- `feature/*` - New features
- `fix/*` - Bug fixes
- `hotfix/*` - Critical fixes
- `ui/*` - UI improvements

### **Merge Strategy:**
```bash
# Switch to main
git checkout main

# Merge feature branch
git merge feature/user-profile-page

# Delete merged branch
git branch -d feature/user-profile-page

# Delete remote branch
git push origin --delete feature/user-profile-page
```

## Version Management

### **Create Release Tags:**
```bash
# Create annotated tag
git tag -a v1.0.0 -m "Release v1.0.0: Initial admin dashboard

Features:
- Complete admin dashboard with asset management
- Device catalog with stock tracking
- User management system
- Supabase integration
- Responsive design with dark mode"

# Push tag to remote
git push origin v1.0.0

# List all tags
git tag -l
```

### **Semantic Versioning:**
- `v1.0.0` - Major release (breaking changes)
- `v1.1.0` - Minor release (new features)
- `v1.1.1` - Patch release (bug fixes)

## Remote Repository Setup

### **GitHub (Recommended):**
```bash
# Create repository on GitHub first, then:
git remote add origin https://github.com/yourusername/shadcn-admin.git
git push -u origin main
```

### **GitLab:**
```bash
git remote add origin https://gitlab.com/yourusername/shadcn-admin.git
git push -u origin main
```

### **Azure DevOps:**
```bash
git remote add origin https://dev.azure.com/yourorg/project/_git/shadcn-admin
git push -u origin main
```

## Common Git Commands

### **Status & History:**
```bash
git status                    # Check working directory
git log --oneline -10         # Recent commits
git log --graph --oneline     # Visual history
git show HEAD                 # Last commit details
```

### **Branching:**
```bash
git branch                    # List branches
git checkout -b new-branch    # Create and switch
git checkout main            # Switch to main
git branch -d old-branch     # Delete merged branch
```

### **Undoing Changes:**
```bash
git checkout -- file.txt     # Discard file changes
git reset HEAD file.txt      # Unstage file
git reset --soft HEAD~1      # Undo last commit (keep changes)
git reset --hard HEAD~1      # Undo last commit (lose changes)
```

### **Collaboration:**
```bash
git pull origin main         # Get latest changes
git push origin main         # Push your changes
git fetch                    # Get remote updates
git merge origin/main        # Merge remote changes
```

## Best Practices

### **✅ DO:**
- Commit frequently with descriptive messages
- Use feature branches for new work
- Keep commits focused on single changes
- Write clear commit messages
- Pull before pushing
- Test before committing

### **❌ DON'T:**
- Commit directly to main for features
- Use vague commit messages ("fixed stuff")
- Commit broken code
- Include sensitive data (.env files)
- Force push to shared branches
- Commit large binary files

## Quick Reference

### **Daily Commands:**
```bash
# Start working
git checkout main
git pull origin main
git checkout -b feature/my-feature

# Make changes, then:
git add .
git commit -m "feat: descriptive message"
git push -u origin feature/my-feature

# When done:
git checkout main
git merge feature/my-feature
git push origin main
git branch -d feature/my-feature
```

### **Emergency Commands:**
```bash
# Stash changes temporarily
git stash
git stash pop

# See what changed
git diff
git diff --staged

# Undo last commit (keep changes)
git reset --soft HEAD~1
```

## Environment Setup

Update your Git config:
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
git config --global init.defaultBranch main
git config --global core.autocrlf true  # Windows
git config --global core.autocrlf input # macOS/Linux
```

---

**Your repository is ready for version control! 🎉**

Current status:
- ✅ Repository initialized
- ✅ Initial commit created
- ✅ Proper .gitignore configured
- ✅ Main branch set up
- ✅ Ready for remote repository connection