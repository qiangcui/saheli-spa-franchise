#!/bin/bash

# Deployment script using rsync/SSH for Saheli Spa Franchise to cPanel
# This is more secure and reliable than FTP

# Configuration - UPDATE THESE VALUES
SSH_HOST="sahelispafranchise.com"
SSH_USER="your-cpanel-username"
SSH_PORT="22"  # Usually 22, but some hosts use custom ports
REMOTE_DIR="/home/your-cpanel-username/public_html/new"  # Update your-cpanel-username
LOCAL_DIR="./dist/"

echo "🚀 Starting deployment to cPanel via SSH/rsync..."

# Check if dist folder exists
if [ ! -d "./dist" ]; then
    echo "❌ Error: dist folder not found. Running build first..."
    npm run build
fi

echo "📤 Uploading files to $REMOTE_DIR..."

# Use rsync to sync files
# SAFE MODE: Only uploads/updates files, never deletes anything on the server
rsync -avz --progress \
    --exclude '.git' \
    --exclude '.DS_Store' \
    --exclude 'node_modules' \
    -e "ssh -p $SSH_PORT" \
    $LOCAL_DIR \
    $SSH_USER@$SSH_HOST:$REMOTE_DIR

if [ $? -eq 0 ]; then
    echo "✅ Deployment successful!"
    echo "🌐 Your website should be available soon"
else
    echo "❌ Deployment failed. Please check your SSH credentials and try again."
    exit 1
fi
