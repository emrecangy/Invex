#!/bin/bash

# Git Remote Setup Script
# Run this script to connect your local repository to a remote repository

echo "🚀 Git Remote Setup Script"
echo "=========================="
echo ""

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "❌ Error: This is not a Git repository"
    echo "Run 'git init' first"
    exit 1
fi

echo "📋 Choose your remote repository provider:"
echo "1) GitHub"
echo "2) GitLab"
echo "3) Azure DevOps"
echo "4) Custom URL"
echo ""

read -p "Enter your choice (1-4): " choice

case $choice in
    1)
        echo "📝 GitHub Setup"
        read -p "Enter your GitHub username: " username
        read -p "Enter repository name: " repo_name
        remote_url="https://github.com/$username/$repo_name.git"
        ;;
    2)
        echo "📝 GitLab Setup"
        read -p "Enter your GitLab username: " username
        read -p "Enter repository name: " repo_name
        remote_url="https://gitlab.com/$username/$repo_name.git"
        ;;
    3)
        echo "📝 Azure DevOps Setup"
        read -p "Enter your organization: " org
        read -p "Enter your project: " project
        read -p "Enter repository name: " repo_name
        remote_url="https://dev.azure.com/$org/$project/_git/$repo_name"
        ;;
    4)
        echo "📝 Custom URL Setup"
        read -p "Enter your repository URL: " remote_url
        ;;
    *)
        echo "❌ Invalid choice"
        exit 1
        ;;
esac

echo ""
echo "🔗 Adding remote repository..."
echo "URL: $remote_url"

# Add remote origin
git remote add origin "$remote_url"

if [ $? -eq 0 ]; then
    echo "✅ Remote repository added successfully!"
    echo ""
    echo "🚀 Pushing to remote repository..."
    
    # Push to remote
    git push -u origin main
    
    if [ $? -eq 0 ]; then
        echo "✅ Successfully pushed to remote repository!"
        echo ""
        echo "🎉 Setup complete! Your repository is now connected to:"
        echo "   $remote_url"
        echo ""
        echo "📚 Next steps:"
        echo "   - View your repository in the web interface"
        echo "   - Set up branch protection rules"
        echo "   - Configure CI/CD if needed"
        echo "   - Invite collaborators"
        echo ""
        echo "📖 For daily workflow, check GIT_WORKFLOW.md"
    else
        echo "❌ Failed to push to remote repository"
        echo "💡 This might be because:"
        echo "   - Repository doesn't exist yet (create it first)"
        echo "   - Authentication issues (check credentials)"
        echo "   - Network connectivity problems"
        echo ""
        echo "🔧 You can manually push later with:"
        echo "   git push -u origin main"
    fi
else
    echo "❌ Failed to add remote repository"
    echo "💡 Check if the URL is correct and try again"
fi

echo ""
echo "🔍 Current remotes:"
git remote -v