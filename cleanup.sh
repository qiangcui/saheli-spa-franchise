# Load configuration from .env.deploy if it exists
if [ -f .env.deploy ]; then
    export $(grep -v '^#' .env.deploy | xargs)
fi

# Configuration
FTP_HOST=${FTP_HOST:-"ftp.sahelispafranchise.com"}
FTP_USER=${FTP_USER:-"admin@sahelispafranchise.com"}
FTP_PASS=${FTP_PASS:-"your-ftp-password"}
REMOTE_DIR=${REMOTE_DIR:-"public_html/new"}

echo "🧹 Cleaning up incorrectly deployed files..."

lftp -c "
set ftp:ssl-allow no
open -u $FTP_USER,$FTP_PASS $FTP_HOST

echo '📋 Current structure:'
ls -la public_html/new/

echo ''
echo '🗑️  Removing nested public_html folder...'
rm -rf public_html/new/public_html

echo ''
echo '✅ Cleanup complete!'
echo '📋 Final structure:'
ls -la public_html/new/

bye
"

echo ""
echo "✅ Cleanup done! Now run ./deploy.sh to deploy correctly."
