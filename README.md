# Job Notification Tracker

> Precision-matched job discovery delivered daily at 9AM.

A premium SaaS application built with the KodNest Premium Build System design philosophy. Stop missing the right jobs with intelligent match scoring and personalized daily digests.

## 🎯 Features

### Core Functionality
- **Intelligent Match Scoring** - Jobs are scored based on your preferences (role keywords, location, mode, experience)
- **Daily Digest Generation** - Get top 10 matching jobs delivered in email-style format
- **Job Status Tracking** - Track applications (Not Applied, Applied, Rejected, Selected)
- **Advanced Filtering** - Filter by location, mode, experience, source, status, and search keywords
- **Save Jobs** - Bookmark jobs to review later
- **Persistent Data** - All preferences, saved jobs, and statuses persist in localStorage

### Routes
- `/` - Landing page with value proposition
- `/dashboard` - Browse and filter 60 realistic Indian tech jobs
- `/saved` - View your saved jobs
- `/digest` - Generate and view daily job digests
- `/settings` - Configure your job preferences
- `/proof` - Final proof and submission system with test checklist

## 🎨 Design System

Built with **KodNest Premium Build System** principles:
- **Calm, Intentional, Coherent, Confident** design
- Off-white background (#F7F6F3)
- Deep red accent (#8B0000)
- Serif headings (Crimson Pro)
- Clean sans-serif body text
- Consistent 8px spacing scale
- No gradients, no glassmorphism, no animation noise
- Premium B2C quality

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/job-notification-tracker.git
cd job-notification-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📦 Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to deploy

Or use the Vercel dashboard:
1. Import your GitHub repository
2. Vercel will auto-detect Vite configuration
3. Click Deploy

## 📊 Dataset

The application includes 60 realistic Indian tech jobs with:
- **Companies**: Infosys, TCS, Wipro, Amazon, Flipkart, Swiggy, Razorpay, PhonePe, Paytm, Zoho, Freshworks, and more
- **Roles**: SDE Intern, Graduate Engineer Trainee, Junior Developer, QA roles, Data Analyst roles, and more
- **Realistic salary ranges**: ₹15k-₹40k/month for internships, 3-28 LPA for full-time roles
- **Locations**: Bengaluru, Pune, Hyderabad, Chennai, Mumbai, Gurugram, Noida
- **Work modes**: Remote, Hybrid, Onsite
- **Experience levels**: Fresher, 0-1, 1-3, 3-5 years

## ✅ Test Checklist

Before marking as "Shipped", verify all 10 tests pass:

1. ✓ Preferences persist after refresh
2. ✓ Match score calculates correctly
3. ✓ "Show only matches" toggle works
4. ✓ Save job persists after refresh
5. ✓ Apply opens in new tab
6. ✓ Status update persists after refresh
7. ✓ Status filter works correctly
8. ✓ Digest generates top 10 by score
9. ✓ Digest persists for the day
10. ✓ No console errors on main pages

## 🏗️ Project Structure

```
job-notification-tracker/
├── src/
│   ├── App.jsx          # Main application component
│   └── main.jsx         # React entry point
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
└── README.md           # Documentation
```

## 💾 Data Persistence

All data is stored in browser localStorage:
- `jobTrackerPreferences` - User preferences
- `jobTrackerSaved` - Saved job IDs
- `jobTrackerStatus` - Job application statuses
- `jobTrackerDigest_{date}` - Daily digest for specific date
- `jobTrackerProof` - Submission links
- `jobTrackerChecklist` - Test completion status

## 🎯 How Matching Works

Jobs are scored 0-100 based on:
1. **Role Keywords** (40 points) - Matches in title or required skills
2. **Location** (25 points) - Exact location match
3. **Work Mode** (20 points) - Remote/Hybrid/Onsite preference
4. **Experience Level** (15 points) - Fresher/0-1/1-3/3-5 match

Total score determines match quality:
- **70-100%** - Excellent match (green badge)
- **50-69%** - Good match (amber badge)
- **0-49%** - Lower match (gray badge)

## 📧 Daily Digest

The digest feature simulates a daily 9AM delivery:
- Selects top 10 jobs by match score
- Ties broken by posting date (most recent first)
- Persists per day in localStorage
- Can be copied to clipboard or sent via email
- Shows recent status updates

## 🔒 Privacy

All data is stored locally in your browser. No data is sent to external servers. Clear your browser's localStorage to reset all data.

## 📄 License

This project is part of the KodNest Premium Build System training program.

## 🙏 Acknowledgments

- Built with KodNest Premium Build System design principles
- Dataset inspired by real Indian tech job market
- Design philosophy: Calm, intentional, professional

---

**Status**: ✅ Ready for Deployment

For questions or issues, please check the test checklist in the `/proof` page.
