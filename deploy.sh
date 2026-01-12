# Load configuration from .env.deploy if it exists
if [ -f .env.deploy ]; then
    export $(grep -v '^#' .env.deploy | xargs)
fi

# Configuration - Defaults (can be overridden by environment variables)
FTP_HOST=${FTP_HOST:-"ftp.sahelispafranchise.com"}
FTP_USER=${FTP_USER:-"your-ftp-username"}
FTP_PASS=${FTP_PASS:-"your-ftp-password"}
REMOTE_DIR=${REMOTE_DIR:-"public_html/new"}
LOCAL_DIR=${LOCAL_DIR:-"./dist"}

echo "🚀 Starting deployment to cPanel..."

# Check if dist folder exists
if [ ! -d "$LOCAL_DIR" ]; then
    echo "❌ Error: dist folder not found. Running build first..."
    npm run build
fi

# Check if lftp is installed
if ! command -v lftp &> /dev/null; then
    echo "📦 lftp not found. Installing via Homebrew..."
    brew install lftp
fi

echo "📤 Uploading files to $REMOTE_DIR..."

# Use lftp to mirror the local dist directory to remote
# SAFE MODE: Only uploads/updates files, never deletes anything on the server
lftp -c "
set ftp:ssl-allow no
open -u $FTP_USER,$FTP_PASS $FTP_HOST
mkdir -p $REMOTE_DIR
mirror --reverse --verbose --exclude .git/ --exclude .DS_Store $LOCAL_DIR $REMOTE_DIR
bye
"

if [ $? -eq 0 ]; then
    echo "✅ Deployment successful!"
    echo "🌐 Your website should be available at: https://sahelispafranchise.com/new"
else
    echo "❌ Deployment failed. Please check your FTP credentials and try again."
    exit 1
fi
