# Frontend Quick Start Guide

## 🎯 Getting Started in 5 Minutes

### Step 1: Install Dependencies
```bash
cd Frontend
npm install
```

### Step 2: Start Development Server
```bash
npm start
```

The frontend will open at `http://localhost:8080`

### Step 3: Configure API Connection
The frontend is pre-configured to connect to the backend at `http://localhost:5000`

If your backend runs on a different address, update `js/main.js`:
```javascript
const API_BASE = 'http://your-backend-url:port/api';
```

### Step 4: Configure API Keys (Optional)
1. Go to **Settings** tab
2. Enter your API keys:
   - WPScan API Key
   - NVD API Key
   - VirusTotal API Key
   - SecurityHeaders API Key
3. Click **Save Settings**

## 📍 Navigation

| Page | Purpose |
|------|---------|
| **Dashboard** | View security overview & metrics |
| **New Scan** | Configure and start scans |
| **Results** | View scan findings |
| **Reports** | Download & manage reports |
| **Settings** | Configure API keys |

## 🚀 Running Your First Scan

1. Click **New Scan**
2. Enter target: `https://example.com`
3. Check modules:
   - ✓ Reconnaissance
   - ✓ Vulnerability Assessment
   - ✓ Defence Configuration
4. Select speed: **Fast**
5. Click **Start Scan**
6. Monitor progress in popup
7. View results on **Results** tab

## 🎨 Interface Overview

### Navigation Bar
- Brand logo and name
- Main navigation tabs
- Supports 5 main pages

### Dashboard
- 4 stat cards (Critical, High, Medium, Score)
- 2 charts (Vulnerability distribution, Scan history)
- Recent scans table
- Top threats list

### Scan Page
- Target URL input
- Module selection (6 modules)
- Speed preset selection
- Submit button with progress tracking

## 🔧 Features Included

✅ Responsive design (mobile, tablet, desktop)
✅ Dark theme optimized for SOC analysts
✅ Real-time data refresh (30s interval)
✅ Chart.js integration for visualizations
✅ Local storage for settings
✅ Modal for scan progress tracking
✅ Comprehensive error handling

## 📊 Dashboard Auto-Refresh

Dashboard updates every 30 seconds automatically:
- Statistics
- Charts
- Recent scans
- Threats

## 🎯 Common Tasks

### Generate a PDF Report
1. Run a scan first
2. Go to **Reports** tab
3. Click **Generate PDF Report**
4. Download generated report

### View Scan Results
1. Complete a scan
2. Auto-redirected to **Results**
3. Click any finding for details
4. View CVSS scores and evidence

### Change Settings
1. Click **Settings** tab
2. Update required fields
3. Click **Save Settings**
4. Settings stored in browser

## 🔐 Data Storage

- Settings: Browser localStorage
- Scans: Client-side state
- Reports: Backend database
- API Keys: Never sent to public servers

## 📱 Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Fully supported |
| Firefox | 88+ | ✅ Fully supported |
| Safari | 14+ | ✅ Fully supported |
| Edge | 90+ | ✅ Fully supported |

## 🐛 Troubleshooting

**Q: Cannot connect to backend**
- A: Ensure Python backend is running on port 5000
- Check firewall settings
- Verify API_BASE URL in main.js

**Q: API key not saving**
- A: Check browser allows localStorage
- Clear browser cache
- Try incognito mode

**Q: Charts not showing**
- A: Verify Chart.js library loaded
- Check browser console for errors
- Refresh page

**Q: Scan won't start**
- A: Enter valid URL (e.g., https://example.com)
- Select at least one module
- Check console for error messages

## 📚 Resources

- [Chart.js Documentation](https://www.chartjs.org)
- [MDN Web Docs](https://developer.mozilla.org)
- [Frontend README](./README.md)

## 🚀 Next Steps

1. ✅ Install and run frontend
2. ✅ Configure API keys (if needed)
3. ✅ Run a test scan
4. ✅ View results and reports
5. 📚 Read full documentation

## 💡 Tips

- Use **Fast** speed for quick tests
- Use **Thorough** speed for comprehensive audits
- Monitor **Dashboard** for real-time updates
- Export reports for stakeholder reviews
- Save frequently in Settings

---

**Need Help?**
Check the main README.md or contact support!
