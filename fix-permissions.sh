# Load configuration from .env.deploy if it exists
if [ -f .env.deploy ]; then
    export $(grep -v '^#' .env.deploy | xargs)
fi

# Configuration
FTP_HOST=${FTP_HOST:-"ftp.sahelispafranchise.com"}
FTP_USER=${FTP_USER:-"admin@sahelispafranchise.com"}
FTP_PASS=${FTP_PASS:-"your-ftp-password"}
REMOTE_DIR=${REMOTE_DIR:-"public_html/new"}

echo "🔧 Fixing permissions and verifying deployment..."

lftp -c "
set ftp:ssl-allow no
open -u $FTP_USER,$FTP_PASS $FTP_HOST

echo '📋 Listing current files in $REMOTE_DIR:'
ls -la $REMOTE_DIR

echo ''
echo '🔐 Setting correct permissions...'
# Set directory permissions to 755
chmod 755 $REMOTE_DIR

# Set file permissions to 644 for all files
chmod 644 $REMOTE_DIR/.htaccess
chmod 644 $REMOTE_DIR/index.html
chmod 755 $REMOTE_DIR/assets
chmod 644 $REMOTE_DIR/assets/*

echo ''
echo '✅ Permissions updated!'
echo '📋 Final file listing:'
ls -la $REMOTE_DIR

bye
"

echo ""
echo "🌐 Try accessing: https://sahelispafranchise.com/new"
echo "   Or try: https://sahelispafranchise.com/new/index.html"
