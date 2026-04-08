# Frontend Setup & Installation Guide

## 📋 Prerequisites

Before setting up the frontend, ensure you have:
- **Node.js** 14.0.0 or higher
- **npm** 6.0.0 or higher
- **A modern web browser** (Chrome, Firefox, Safari, Edge)
- **Python backend running** (see main README)

### Verify Installation

```bash
# Check Node.js version
node --version    # Should show v14.0.0 or higher

# Check npm version
npm --version     # Should show 6.0.0 or higher
```

## 🚀 Installation Steps

### Step 1: Navigate to Frontend Directory

```bash
cd Frontend
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- **Chart.js** - Data visualization
- **Axios** - HTTP client (optional, for backend integration)
- **http-server** - Development server

### Step 3: Configure Backend Connection

Edit `js/main.js` and update the API_BASE:

```javascript
// Development
const API_BASE = 'http://localhost:5000/api';

// Production
// const API_BASE = 'https://your-domain.com/api';
```

### Step 4: Start Development Server

```bash
npm start
```

The server will start on `http://localhost:8080`

## 📁 Project Structure

```
Frontend/
├── index.html              # Main HTML template
├── package.json            # Dependencies & scripts
├── manifest.json           # PWA manifest
├── .gitignore              # Git ignore rules
├── README.md               # Full documentation
├── QUICKSTART.md           # Quick start guide
├── SETUP.md                # This file
│
├── css/
│   ├── style.css           # Core styles (1000+ lines)
│   │   ├── Variables (colors, fonts, spacing)
│   │   ├── Typography & links
│   │   ├── Navbar styling
│   │   ├── Form elements
│   │   ├── Cards & components
│   │   ├── Tables
│   │   └── Responsive design
│   │
│   └── dashboard.css       # Dashboard-specific (800+ lines)
│       ├── Stat cards
│       ├── Charts & graphs
│       ├── Tables & lists
│       ├── Modals & forms
│       └── Responsive layouts
│
├── js/
│   ├── main.js             # Core app logic (300+ lines)
│   │   ├── Navigation
│   │   ├── State management
│   │   ├── Scan handling
│   │   ├── Results management
│   │   ├── Reports
│   │   └── Settings
│   │
│   ├── dashboard.js        # Dashboard functionality (150+ lines)
│   │   ├── Chart initialization
│   │   ├── Stats updates
│   │   ├── Auto-refresh
│   │   └── Data loading
│   │
│   └── scan.js             # Scan page logic (100+ lines)
│       ├── Auto-complete
│       ├── Module selection
│       ├── Validation
│       └── Speed presets
│
└── assets/ (optional)
    ├── icons/
    ├── images/
    └── fonts/
```

## 🔧 Configuration

### API Keys Configuration

1. Start the frontend (`npm start`)
2. Navigate to **Settings** tab
3. Fill in your API keys:
   - **WPScan API Key**: www.wpscan.com
   - **NVD API Key**: nvd.nist.gov/developers
   - **VirusTotal API Key**: www.virustotal.com
   - **SecurityHeaders API Key**: Optional
4. Click **Save Settings**

### Environment Variables (Optional)

Create a `.env` file in Frontend directory:

```env
VITE_API_BASE=http://localhost:5000/api
VITE_BACKEND_URL=http://localhost:5000
VITE_ENABLE_LOGGING=true
```

## 📊 Features Overview

### ✅ Dashboard
- Real-time security metrics
- 4 KPI cards (Critical, High, Medium, Score)
- 2 interactive charts (vulnerability distribution, scan history)
- Recent scans table
- Attack threat list

### ✅ New Scan
- Target URL input with validation
- Module selection (6 modules)
- Speed presets (Fast/Normal/Thorough)
- Auto Scan option (run all)
- Custom Scan option (select modules)
- Progress modal

### ✅ Results
- Vulnerability listing
- Severity badges (Critical/High/Medium/Low)
- CVSS scores
- Evidence and details
- Filterable results

### ✅ Reports
- PDF generation
- Report history
- Download options
- View functionality
- Report metadata

### ✅ Settings
- API key configuration
- Nuclei template toggle
- Rate limit adjustment
- Local settings persistence

## 🎨 Customization

### Changing Colors

Edit CSS variables in `css/style.css`:

```css
:root {
    --primary-color: #00d4ff;      /* Main color */
    --primary-dark: #0099cc;        /* Primary dark */
    --critical: #dc2626;            /* Critical red */
    --high: #f97316;                /* High orange */
    --medium: #eab308;              /* Medium yellow */
    --low: #10b981;                 /* Low green */
    --background: #0f1419;          /* Dark background */
    --surface: #1a2332;             /* Card background */
}
```

### Changing Fonts

Update in `css/style.css`:

```css
html, body {
    font-family: 'Your Font', sans-serif;
}
```

### Custom Logo

Replace navbar brand in `index.html`:

```html
<div class="navbar-brand">
    <img src="your-logo.png" alt="Logo">
    <span>Your App Name</span>
</div>
```

## 🔄 Building for Production

### Using http-server (Simple)

```bash
npm run build
# Server runs in production mode
```

### Using a Static Host

1. All files in `Frontend/` directory are static
2. Upload to any static hosting (GitHub Pages, Netlify, Vercel, etc.)
3. Update API_BASE to production backend URL
4. Deploy with `npm run build`

### Deployment Checklist

- [ ] Update API_BASE to production URL
- [ ] Review all API endpoints
- [ ] Test all forms and inputs
- [ ] Check responsive design on mobile
- [ ] Verify dark mode looks correct
- [ ] Test with different browsers
- [ ] Check console for errors
- [ ] Test with real backend API
- [ ] Setup CORS properly on backend
- [ ] Enable HTTPS on production

## 🐛 Debugging

### View Console Errors
```
Press F12 → Console tab → Look for errors
```

### Enable Debug Mode

In `js/main.js`, add:
```javascript
const DEBUG = true;  // Enable debug logging
```

### Check Network Requests
```
Press F12 → Network tab → Monitor API calls
```

## 🚀 Performance Tips

1. **Minify CSS/JS** for production
2. **Enable gzip compression** on server
3. **Use CDN** for third-party libraries
4. **Lazy load images** if added
5. **Cache-busting** for CSS/JS updates

## 🔐 Security Considerations

1. ✅ No passwords stored in frontend
2. ✅ API keys stored in browser localStorage only
3. ✅ HTTPS recommended for production
4. ✅ CORS configured on backend
5. ✅ XSS protection via innerHTML escaping
6. ✅ CSRF tokens for sensitive operations (optional)

## 📱 Responsive Breakpoints

```css
Mobile:     < 480px
Tablet:     480px - 768px
Desktop:    768px - 1024px
Large:      > 1024px
```

## 🎯 Testing Checklist

- [ ] Dashboard loads correctly
- [ ] Charts display without errors
- [ ] Forms submit successfully
- [ ] Navigation works smoothly
- [ ] Settings save and persist
- [ ] Mobile layout responsive
- [ ] Dark mode comfortable
- [ ] All buttons clickable
- [ ] No console errors

## 🆘 Common Issues

### Port Already in Use
```bash
# Kill process on port 8080
lsof -ti:8080 | xargs kill -9

# Or use different port
node_modules/.bin/http-server -p 9000
```

### CORS Errors
Backend must allow frontend origin:
```python
CORS(app, resources={r"/api/*": {"origins": "http://localhost:8080"}})
```

### localStorage Not Working
- Check browser privacy settings
- Try incognito mode
- Ensure third-party cookies enabled

### Charts Not Rendering
- Verify Chart.js loaded (F12 → Network)
- Check data format matches Chart.js requirements
- Ensure canvas elements exist

## 📞 Support

- **Issues**: Create GitHub issue
- **Questions**: Check README.md
- **Bugs**: Report with console errors
- **Features**: Submit enhancement request

## 📚 Resources

- [Chart.js Docs](https://www.chartjs.org/docs)
- [MDN Web Docs](https://developer.mozilla.org)
- [W3Schools HTML/CSS/JS](https://www.w3schools.com)
- [Frontend README](./README.md)

## ✅ Verification

After installation, verify everything works:

```bash
# 1. Frontend running
npm start
# → Opens http://localhost:8080

# 2. Check for errors
# → Press F12, Console tab, no red errors

# 3. Test navigation
# → Click all nav tabs, pages load

# 4. Test sample data
# → Dashboard shows sample stats

# 5. Test forms
# → Fill and submit scan form

# 6. Check settings
# → Settings page loads and saves
```

## 🎓 Next Steps

1. ✅ Complete this setup
2. ✅ Verify in browser
3. ✅ Configure API keys (Settings tab)
4. ✅ Test with backend (run Python app)
5. ✅ Try a test scan
6. 📚 Read full README.md
7. 🚀 Deploy to production

---

**Version**: 3.0.0  
**Last Updated**: 2026-04-08  
**Setup Time**: ~5-10 minutes
