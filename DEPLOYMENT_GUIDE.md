# Deployment Guide - Job Notification Tracker

This guide will walk you through deploying your Job Notification Tracker to GitHub and Vercel.

## 📋 Prerequisites

Before you begin, make sure you have:
- A GitHub account (create one at https://github.com/signup)
- A Vercel account (sign up at https://vercel.com using your GitHub account)
- Git installed on your computer
- Node.js 16+ installed

## 🚀 Step 1: Upload to GitHub

### Option A: Using GitHub Website (Easiest)

1. **Download and extract the project folder** you received

2. **Create a new repository on GitHub:**
   - Go to https://github.com/new
   - Repository name: `job-notification-tracker`
   - Description: "Precision-matched job discovery delivered daily"
   - Make it Public
   - Do NOT initialize with README (we already have one)
   - Click "Create repository"

3. **Upload files:**
   - On the repository page, click "uploading an existing file"
   - Drag and drop ALL files from your project folder
   - Commit message: "Initial commit - Job Notification Tracker"
   - Click "Commit changes"

### Option B: Using Git Command Line

1. **Open terminal in your project folder**

2. **Initialize git and push:**
```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Job Notification Tracker"

# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR_USERNAME/job-notification-tracker.git

# Push to GitHub
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## 🌐 Step 2: Deploy to Vercel

### Method 1: Using Vercel Dashboard (Recommended)

1. **Go to Vercel:**
   - Visit https://vercel.com
   - Click "Sign Up" and use "Continue with GitHub"
   - Authorize Vercel to access your GitHub

2. **Import Project:**
   - Click "Add New..." → "Project"
   - Find your `job-notification-tracker` repository
   - Click "Import"

3. **Configure Project:**
   - Framework Preset: Vite (should auto-detect)
   - Root Directory: `./`
   - Build Command: `npm run build` (should be auto-filled)
   - Output Directory: `dist` (should be auto-filled)
   - Install Command: `npm install` (should be auto-filled)

4. **Deploy:**
   - Click "Deploy"
   - Wait 2-3 minutes for deployment to complete
   - You'll get a URL like: `https://job-notification-tracker-xxxxx.vercel.app`

### Method 2: Using Vercel CLI

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Login to Vercel:**
```bash
vercel login
```

3. **Deploy:**
```bash
cd job-notification-tracker
vercel
```

4. **Follow the prompts:**
   - Set up and deploy? Yes
   - Which scope? Your username
   - Link to existing project? No
   - Project name: job-notification-tracker
   - Directory: ./
   - Override settings? No

5. **Production deployment:**
```bash
vercel --prod
```

## ✅ Step 3: Complete the Proof Page

Once deployed, return to your app and complete the proof:

1. **Open your deployed app** at the Vercel URL

2. **Navigate to `/proof` page**

3. **Fill in the artifact collection:**
   - Lovable Project Link: (if you used Lovable, otherwise leave this as your GitHub URL)
   - GitHub Repository Link: `https://github.com/YOUR_USERNAME/job-notification-tracker`
   - Deployed URL: Your Vercel URL (e.g., `https://job-notification-tracker-xxxxx.vercel.app`)

4. **Complete the test checklist:**
   - Go through each of the 10 test items
   - Verify each functionality works
   - Check the boxes as you confirm

5. **Copy Final Submission:**
   - Once all tests pass and links are filled
   - Click "Copy Final Submission"
   - Save this for your records

## 🔧 Troubleshooting

### Build Fails on Vercel

**Error: Missing dependencies**
- Make sure `package.json` is in the root directory
- Check that all dependencies are listed correctly

**Error: Build command failed**
- Verify `vite.config.js` is present
- Check that `src/App.jsx` and `src/main.jsx` exist

### Application Doesn't Load

**Blank white screen**
- Open browser console (F12)
- Check for JavaScript errors
- Verify all files uploaded correctly

**Routes don't work (404 on refresh)**
- Vercel handles this automatically for Vite
- If issues persist, add `vercel.json`:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```

### Features Not Working

**Data doesn't persist**
- This is normal - localStorage is browser-specific
- Data will only persist in the browser where you set it

**Jobs don't show**
- Check browser console for errors
- Verify the dataset is included in `App.jsx`

## 📱 Testing Your Deployment

After deployment, test these key features:

1. ✅ Landing page loads correctly
2. ✅ Navigation works (all routes accessible)
3. ✅ Can set preferences in Settings
4. ✅ Dashboard shows 60 jobs
5. ✅ Filters work correctly
6. ✅ Can save jobs
7. ✅ Can change job status
8. ✅ Digest generates correctly
9. ✅ All data persists after page refresh
10. ✅ Mobile responsive (test on phone)

## 🎉 You're Done!

Your Job Notification Tracker is now live! Share your deployment URL and GitHub repository.

## 📞 Need Help?

Common issues and solutions:

- **"Command not found" errors**: Make sure Node.js and npm are installed
- **GitHub push rejected**: Check your authentication (use Personal Access Token if needed)
- **Vercel build timeout**: This shouldn't happen with this small app, contact Vercel support
- **Environment variables needed**: This app doesn't need any environment variables

## 🔄 Making Updates

To update your deployed app:

1. **Make changes locally**
2. **Push to GitHub:**
```bash
git add .
git commit -m "Description of changes"
git push
```
3. **Vercel auto-deploys** - Your changes will be live in 2-3 minutes!

---

**Pro Tip**: Vercel provides preview deployments for every push. You can test changes before they go to production by creating a new branch and pushing there first.
