# Deployment Guide for Saheli Spa Franchise

## 📋 Prerequisites

Before deploying, you need:
1. cPanel login credentials
2. FTP/SSH access to your hosting account
3. The target folder name where you want to deploy

## 🚀 Deployment Methods

### Method 1: FTP Deployment (deploy.sh)

**Step 1:** Edit the `deploy.sh` file and update these values:
```bash
FTP_HOST="ftp.sahelispafranchise.com"
FTP_USER="your-ftp-username"
FTP_PASS="your-ftp-password"
REMOTE_DIR="/public_html/your-folder-name"
```

**Step 2:** Run the deployment:
```bash
./deploy.sh
```

### Method 2: SSH/rsync Deployment (deploy-ssh.sh) - RECOMMENDED

**Step 1:** Edit the `deploy-ssh.sh` file and update these values:
```bash
SSH_HOST="sahelispafranchise.com"
SSH_USER="your-cpanel-username"
SSH_PORT="22"
REMOTE_DIR="/home/your-username/public_html/your-folder-name"
```

**Step 2:** Run the deployment:
```bash
./deploy-ssh.sh
```

## 📁 Finding Your cPanel Username and Path

1. Log into cPanel
2. Look for "File Manager" or check the top-right corner for your username
3. Common paths:
   - Main domain: `/home/username/public_html/`
   - Subdirectory: `/home/username/public_html/folder-name/`

## 🔑 Getting FTP/SSH Credentials

### FTP Credentials:
1. Log into cPanel
2. Go to "FTP Accounts"
3. Create a new FTP account or use your main cPanel account
4. FTP Host is usually: `ftp.sahelispafranchise.com` or `sahelispafranchise.com`

### SSH Access:
1. Contact your hosting provider to enable SSH access
2. SSH Host is usually: `sahelispafranchise.com`
3. SSH Port is usually: `22` (check with your host)
4. Username is your cPanel username

## 🛠️ Manual Deployment (If scripts don't work)

1. Build the project:
   ```bash
   npm run build
   ```

2. The built files will be in the `dist/` folder

3. Upload via cPanel File Manager:
   - Log into cPanel
   - Open "File Manager"
   - Navigate to your target directory
   - Upload the compressed file: `saheli-spa-build.tar.gz`
   - Right-click and extract it
   - Or upload files from `dist/` folder individually

## 📝 Important Notes

- The `.htaccess` file is included to handle React Router routing
- Make sure to upload ALL files from the `dist/` folder
- The deployment will create a NEW folder and won't affect existing files
- After deployment, your site will be at: `https://sahelispafranchise.com/your-folder-name/`

## 🐛 Troubleshooting

**Issue:** "Permission denied"
- Solution: Make sure the scripts are executable: `chmod +x deploy.sh deploy-ssh.sh`

**Issue:** "lftp: command not found"
- Solution: Install lftp: `brew install lftp`

**Issue:** "Connection refused"
- Solution: Verify your FTP/SSH credentials and that the service is enabled in cPanel

**Issue:** "Directory not found"
- Solution: Check the remote directory path - it should match your cPanel file structure

## 🔄 Updating the Website

To update your deployed website:
1. Make your changes locally
2. Test with `npm run dev`
3. Run the deployment script again: `./deploy.sh` or `./deploy-ssh.sh`
4. The script will automatically sync the changes
