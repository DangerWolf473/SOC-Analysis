# CyberDefence Analyst Platform - Frontend

Professional Vue.js web interface for the CyberDefence Analyst Platform v3.0

## 📋 Features

### Dashboard
- Real-time security metrics and KPIs
- Vulnerability distribution charts
- Scan history visualization
- Top threats detected
- Security score overview

### Scan Module
- Intuitive target input
- Module selection (Reconnaissance, Vulnerability, Defence, SIEM, etc.)
- Speed presets (Fast, Normal, Thorough)
- Auto Scan option (runs all modules)
- Custom Scan option (select specific modules)
- Real-time progress tracking

### Results Management
- Detailed vulnerability findings
- CVSS severity scoring
- Evidence and remediation details
- Filterable results table
- Export functionality

### Reports
- PDF generation
- Report history
- Download & view options
- HTML export
- Customizable report templates

### Settings
- API key configuration (WPScan, NVD, VirusTotal, SecurityHeaders)
- Nuclei template settings
- Rate limiting preferences
- User preferences

## 🚀 Getting Started

### Prerequisites
- Node.js 14+ (for development server)
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. Navigate to the Frontend directory:
```bash
cd Frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will be available at `http://localhost:8080`

## 📁 Project Structure

```
Frontend/
├── index.html              # Main HTML file
├── package.json            # Dependencies and scripts
├── css/
│   ├── style.css          # Main styles
│   └── dashboard.css      # Dashboard-specific styles
├── js/
│   ├── main.js            # Core application logic
│   ├── dashboard.js       # Dashboard functionality
│   └── scan.js            # Scan page logic
└── README.md              # This file
```

## 🔧 Configuration

### API Endpoints

Update the `API_BASE` variable in `js/main.js`:

```javascript
const API_BASE = 'http://localhost:5000/api';
```

### API Keys

Configure your API keys in the Settings page:
- **WPScan API**: Get from wpscan.com
- **NVD API**: Get from nvd.nist.gov
- **VirusTotal API**: Get from virustotal.com
- **SecurityHeaders API**: Optional

## 🎨 UI/UX Highlights

### Color Scheme
- **Primary**: Cyan (#00d4ff)
- **Critical**: Red (#dc2626)
- **High**: Orange (#f97316)
- **Medium**: Yellow (#eab308)
- **Low**: Green (#10b981)

### Responsive Design
- Mobile-friendly interface
- Tablets (768px)
- Desktop (1024px+)
- Ultra-wide displays

### Dark Mode
- Dark theme optimized for SOC analysts
- Reduces eye strain during long sessions
- High contrast for accessibility

## 📊 Dashboard Metrics

- **Critical Vulnerabilities**: Count of CVSS 9.0-10.0
- **High Severity Issues**: Count of CVSS 7.0-8.9
- **Medium Issues**: Count of CVSS 4.0-6.9
- **Security Score**: 0-100 overall rating
- **Recent Scans**: Last 10 scans performed
- **Top Threats**: Classification by attack type

## 🔐 Security Features

- Local settings storage (localStorage)
- No sensitive data in URLs
- HTTPS support
- CORS protection
- Rate limiting UI indicators

## 🚀 Advanced Features

### Auto Scan
Runs all modules sequentially on a target:
- Reconnaissance
- Vulnerability Assessment (with VirusTotal, Nuclei)
- Defence Configuration
- SIEM Analysis
- Policy Generation
- PDF Report
- Dashboard Display

### Custom Scan
Select individual modules for surgical scanning:
- Fast execution
- Flexible module combinations
- Targeted analysis

## 📱 Browser Support

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🔗 Integration with Backend

The frontend connects to the Python backend via REST API:

```
POST /api/scans          - Start new scan
GET /api/scans/{id}      - Get scan results
GET /api/reports         - List reports
POST /api/reports/pdf    - Generate PDF
GET /api/settings        - Load settings
POST /api/settings       - Save settings
```

## 📖 Usage Examples

### Starting a Scan
1. Navigate to "New Scan"
2. Enter target URL
3. Select modules
4. Choose scan speed
5. Click "Start Scan"

### Viewing Results
1. Go to "Results" tab
2. View discovered vulnerabilities
3. Click on finding for details
4. Generate report if needed

### Configuring Settings
1. Open "Settings"
2. Enter API keys
3. Adjust preferences
4. Click "Save Settings"

## 🐛 Troubleshooting

### Scans not starting
- Check backend is running on correct port
- Verify API_BASE URL is correct
- Check browser console for errors

### Charts not displaying
- Ensure Chart.js library loaded
- Check for JavaScript errors
- Verify data format from backend

### Settings not saving
- Check browser allows localStorage
- Verify localStorage is not disabled
- Try clearing cache

## 📝 Development Notes

### Adding New Pages
1. Add HTML section in `index.html`
2. Add CSS in appropriate CSS file
3. Add navigation link
4. Add case in `navigateToPage()` function
5. Implement page initialization

### Customizing Colors
Edit CSS variables in `style.css`:
```css
:root {
    --primary-color: #00d4ff;
    --critical: #dc2626;
    /* ... more variables ... */
}
```

## 🔄 Real-time Updates

The dashboard auto-refreshes every 30 seconds:
- Statistics update
- Recent scans reload
- Charts refresh with new data

## 📦 Building for Production

```bash
npm run build
```

Deploy the Frontend folder to any static hosting service.

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create feature branch
3. Submit pull request

## 📄 License

MIT License - See LICENSE file

## 👨‍💻 Author

Tudorache Flavius Robert
SecuritateIT.ro
Final Year Cybersecurity Project

## 📞 Support

For issues and questions:
- GitHub Issues
- Email: your-email@example.com
- Documentation: docs/

---

**Version**: 3.0.0  
**Last Updated**: April 8, 2026
