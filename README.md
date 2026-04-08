# 🛡️ CyberDefence Analyst Platform v3.0

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python 3.8+](https://img.shields.io/badge/python-3.8+-blue.svg)](https://www.python.org/downloads/)
[![Node.js 14+](https://img.shields.io/badge/node.js-14+-green.svg)](https://nodejs.org/)
[![Platform: Windows/Linux/Mac](https://img.shields.io/badge/platform-Windows%2FLinux%2FMac-lightgrey.svg)]()

> **A comprehensive Security Operation Center (SOC) analyst platform for automated cybersecurity assessments**

## 📸 Overview

CyberDefence Analyst Platform is an all-in-one security assessment tool that combines multiple security scanning techniques into a unified interface. It performs deep security analysis, vulnerability detection, compliance checking, and generates professional reports.

### Key Capabilities

```
┌─────────────────────────────────────────────────────────────┐
│                   CYBERDEFENCE v3.0                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  📍 MODULE 1 → Reconnaissance & Tech Stack Fingerprinting  │
│  🎯 MODULE 2 → Vulnerability Assessment (CVSS + VirusTotal) │
│  🛡️  MODULE 3 → Defence Configuration Check                │
│  📊 MODULE 4 → SIEM Log Analysis & Threat Detection        │
│  📋 MODULE 5 → Security Policy Generator                   │
│  📄 MODULE 6 → Full PDF Report Generation                  │
│  📈 MODULE 7 → Security Overview Dashboard                 │
│  ⚡ MODULE 8 → Auto Scan (Full Pipeline)                   │
│  🎛️  MODULE 9 → Custom Scan (Select Modules)               │
│  🕐 MODULE 10 → Scan History                               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## 🚀 Live Data Sources

The platform integrates with **6 real security data sources**:

| Source | Integration | Purpose |
|--------|-------------|---------|
| **Nmap v7.93** | Port Scanning | Service discovery & fingerprinting |
| **WPScan API** | WordPress CVEs | Plugin & theme vulnerability detection |
| **NVD (NIST)** | CVE Database | Official vulnerability scoring (CVSS) |
| **VirusTotal API** | Reputation Check | Domain reputation across 90+ engines |
| **Nuclei v3.7.1** | Template Scanning | 92+ vulnerability scanning templates |
| **Sucuri SiteCheck** | Blacklist Check | Malware & blacklist detection |

## 📋 Features

### ✨ Reconnaissance Module
- 🔍 Port scanning and service identification
- 📦 Technology stack fingerprinting (CMS, frameworks, libraries)
- 🌐 SSL/TLS certificate analysis
- 📡 DNS resolution and IP information
- 🔐 Security headers detection

### 🎯 Vulnerability Assessment
- **CVSS Scoring** - Official CVSS v2/v3 metrics
- **VirusTotal Integration** - 90+ antivirus engine checks
- **Nuclei Templates** - 92+ security scanning templates
- **WPScan Detection** - WordPress-specific CVE database
- **SecurityHeaders Grading** - A-F rating system
- **Backup File Detection** - Exposed backup discovery
- **Rate Limiting Analysis** - Brute force protection check

### 🛡️ Defence Configuration
- HTTP security headers verification (CSP, HSTS, X-Frame-Options, etc.)
- WAF/Firewall detection (Cloudflare, Sucuri, ModSecurity)
- SSL/TLS strength assessment
- WordPress admin URL exposure check
- XML-RPC endpoint detection
- 2FA/MFA implementation check
- 12-point security posture scoring

### 📊 SIEM Log Analysis
- Real-time log parsing (Apache, Nginx, fail2ban)
- Attack pattern detection (SQL injection, XSS, directory traversal)
- Brute force attack identification
- DDoS attempt detection
- Malware upload monitoring
- IP reputation analysis
- Top attacker IP tracking

### 📋 Security Policy Generator
- Dynamic policy creation for:
  - Password policies (ISO 27001)
  - Incident response procedures
  - Access control policies
  - Data protection compliance
  - Vulnerability management

### 📄 PDF Report Generation
- Professional security reports with:
  - Executive summary
  - Vulnerability details with CVSS scores
  - Defence configuration results
  - SIEM analysis summary
  - Actionable recommendations
  - Risk ratings

### 📈 Security Dashboard
- Real-time security metrics
- Vulnerability distribution charts
- Scan history timeline
- Top threats visualization
- Security posture score

## 🏗️ Architecture

```
CyberDefence/
│
├── 📚 Backend (Python)
│   ├── cyberdefence_platform_v3.py    (2000+ lines)
│   │   ├── 7 Core Modules
│   │   ├── 3 Scanning Modes
│   │   ├── Real API Integrations
│   │   └── SQLite Database
│   │
│   ├── config.json                    (API keys & settings)
│   ├── requirements.txt                (Python dependencies)
│   └── data/                           (Scan results storage)
│       ├── recon/
│       ├── vuln/
│       ├── defence/
│       ├── siem/
│       ├── policies/
│       └── reports/
│
├── 🎨 Frontend (HTML/CSS/JavaScript)
│   ├── index.html                     (UI template)
│   ├── js/
│   │   ├── main.js                    (Core logic)
│   │   ├── dashboard.js               (Dashboard functionality)
│   │   └── scan.js                    (Scan handling)
│   │
│   ├── css/
│   │   ├── style.css                  (Main styles)
│   │   └── dashboard.css              (Dashboard styles)
│   │
│   ├── package.json                   (Dependencies)
│   ├── manifest.json                  (PWA manifest)
│   └── README.md                      (Frontend docs)
│
└── 📖 Documentation
    ├── README.md                      (This file)
    ├── ARCHITECTURE.md                (Technical design)
    ├── API.md                         (API documentation)
    └── CONTRIBUTING.md                (Development guide)
```

## 💻 System Requirements

### Backend
- **Python** 3.8 or higher
- **pip** package manager
- **RAM** 4GB minimum
- **Storage** 500MB minimum
- **OS** Windows/Linux/macOS

### Frontend
- **Node.js** 14.0+ (for development)
- **npm** 6.0+ or yarn
- **Modern browser** (Chrome, Firefox, Safari, Edge)

### External Dependencies
- **Nmap** (optional, for advanced port scanning)
- **Go** (optional, for Nuclei template scanning)
- API keys (optional, for full functionality):
  - WPScan API
  - NVD API
  - VirusTotal API
  - SecurityHeaders API

## 🔧 Installation

### Quick Start (5 minutes)

#### 1. Clone Repository
```bash
git clone https://github.com/yourusername/cyberdefence-platform.git
cd cyberdefence-platform
```

#### 2. Backend Setup
```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

#### 3. Frontend Setup
```bash
cd Frontend
npm install
```

#### 4. Configure API Keys
Edit `cyberdefence/config.json`:
```json
{
  "wpscan_api_key": "your_key_here",
  "nvd_api_key": "your_key_here",
  "virustotal_api_key": "your_key_here",
  "securityheaders_api_key": "your_key_here",
  "nuclei_enabled": true,
  "rate_limit_delay": 1.5
}
```

#### 5. Run Application

**Backend:**
```bash
cd cyberdefence
python cyberdefence_platform_v3.py
```

**Frontend (new terminal):**
```bash
cd Frontend
npm start
```

Access the dashboard at `http://localhost:8080`

## 📖 Usage Guide

### Running Scans

#### Via CLI (Backend)
```bash
# Interactive menu-driven interface
python cyberdefence_platform_v3.py
```

#### Via Web Interface (Frontend)
1. Open `http://localhost:8080`
2. Click **New Scan**
3. Enter target: `https://example.com`
4. Select modules
5. Click **Start Scan**
6. View results on **Results** tab

### Scan Types

#### Module 1: Reconnaissance
```
Target: example.com
Discovers:
  - IP address & DNS info
  - Open ports (21, 22, 80, 443, etc.)
  - Server type & CMS detection
  - SSL/TLS certificate info
  - Security headers
  - Technologies in use
```

#### Module 2: Vulnerability Assessment
```
Target: example.com
Checks:
  - CVSS scored vulnerabilities
  - VirusTotal reputation (90+ engines)
  - Nuclei scanning templates
  - WPScan WordPress CVEs
  - SecurityHeaders grading (A-F)
  - Backup file exposure
  - Weak SSL/TLS
```

#### Module 3: Defence Configuration
```
Target: example.com
Verifies:
  - HTTPS implementation
  - HTTP→HTTPS redirect
  - Security headers (CSP, HSTS, etc.)
  - WAF presence
  - Cloudflare DDoS protection
  - WordPress admin accessibility
  - Rate limiting
  - 2FA requirement
```

#### Module 4: SIEM Log Analysis
```
Detects:
  - SQL injection attempts
  - XSS attacks
  - Brute force attacks
  - Malware uploads
  - Port scans
  - Directory traversal
  - DDoS patterns
```

#### Module 8: Auto Scan (Full Pipeline)
```
Runs all modules automatically:
  1. Reconnaissance
  2. Vulnerability Assessment
  3. Defence Configuration
  4. SIEM Analysis
  5. Policy Generation
  6. PDF Report
  7. Dashboard
```

## 📊 Sample Output

### Vulnerability Report
```
VULNERABILITY: SQL Injection
Severity:     CRITICAL (CVSS 9.1)
CVE ID:       CVE-2025-XXXX
Confirmed:    YES
Evidence:     Path parameter vulnerable to UNION SELECT
CVSS Score:   9.1
Status:       Active
```

### Security Score
```
Defence Configuration Results:
✅ HTTPS/SSL Certificate     → PASS
❌ HTTP→HTTPS Redirect       → FAIL
✅ Security Headers          → PASS
✅ WAF Detection            → PASS
❌ WordPress Admin URL       → FAIL
✅ XML-RPC Endpoint         → PASS

Overall Score: 67/100 (ACCEPTABLE)
```

## 🔑 API Integration

### Supported APIs

#### 1. WPScan API
- **Purpose**: WordPress vulnerability detection
- **Endpoint**: https://wpscan.com/api/v3
- **Auth**: API key required
- **Rate Limit**: Depends on subscription

#### 2. NVD (NIST) API
- **Purpose**: Official CVE scoring
- **Endpoint**: https://services.nvd.nist.gov/rest/json/cves/2.0
- **Auth**: Optional API key
- **Rate Limit**: 5 req/30 sec (5000/hour with key)

#### 3. VirusTotal API
- **Purpose**: Domain reputation check
- **Endpoint**: https://www.virustotal.com/api/v3
- **Auth**: API key required (free tier available)
- **Coverage**: 90+ antivirus engines

#### 4. SecurityHeaders.com
- **Purpose**: Security header grading
- **Method**: HTTP header analysis
- **Auth**: None required
- **Rating**: A-F scale

#### 5. Nuclei Templates
- **Purpose**: Vulnerability template scanning
- **Requirement**: Go installation
- **Templates**: 92+ built-in templates
- **Usage**: Automatic if installed

## 📁 Project Structure

```
cyberdefence-platform/
│
├── cyberdefence/                      # Backend
│   ├── cyberdefence_platform_v3.py   # Main application (2000+ lines)
│   ├── config.json                    # Configuration
│   ├── requirements.txt               # Python dependencies
│   ├── errors.txt                     # Error log
│   ├── setup.sh                       # Setup script
│   ├── data/                          # Scan results
│   │   ├── recon/                    # Reconnaissance scans
│   │   ├── vuln/                     # Vulnerability assessments
│   │   ├── defence/                  # Defence checks
│   │   ├── siem/                     # SIEM analyses
│   │   ├── policies/                 # Generated policies
│   │   └── reports/                  # PDF reports
│   └── cyberdefence.db               # SQLite database
│
├── Frontend/                          # Frontend
│   ├── index.html                    # Main UI
│   ├── package.json                  # NPM dependencies
│   ├── manifest.json                 # PWA manifest
│   ├── js/
│   │   ├── main.js                   # Core logic
│   │   ├── dashboard.js              # Dashboard
│   │   └── scan.js                   # Scan handling
│   ├── css/
│   │   ├── style.css                 # Main styles
│   │   └── dashboard.css             # Dashboard styles
│   ├── data/                         # Frontend assets
│   ├── README.md                     # Frontend docs
│   ├── QUICKSTART.md                 # Quick start
│   └── SETUP.md                      # Setup guide
│
├── README.md                          # This file
├── ARCHITECTURE.md                    # Architecture docs
├── API.md                             # API documentation
├── LICENSE                            # MIT License
└── .gitignore                         # Git ignore rules
```

## 📚 Dependencies

### Python Backend
```
requests              - HTTP client for API calls
rich                  - Enhanced CLI output
fpdf2                 - PDF report generation
nmap                  - Port scanning (optional)
```

See `requirements.txt` for complete list.

### Frontend
```
chart.js              - Data visualization
axios                 - HTTP client (optional)
http-server           - Development server
```

## 🔐 Security & Privacy

- ✅ **No Data Collection**: Platform doesn't collect usage data
- ✅ **Local Storage**: All scans stored locally
- ✅ **API Keys**: Stored securely in config file (not tracked)
- ✅ **HTTPS Support**: Encrypted API communications
- ✅ **No Telemetry**: Zero tracking/analytics
- ✅ **Open Source**: Fully auditable code

### API Key Management

1. Create accounts on API providers (free/paid)
2. Generate API keys
3. Add to `config.json`
4. Keys never leave your machine
5. All processing is local

## 🐛 Troubleshooting

### Common Issues

#### "Module not found" Error
```bash
# Ensure virtual environment is activated
# Windows:
venv\Scripts\activate

# Then reinstall requirements
pip install -r requirements.txt
```

#### Port Already in Use
```bash
# Change port in Frontend/main.js
const API_BASE = 'http://localhost:5001/api';  # Different port
```

#### API Key Invalid
```bash
# Verify API key format in config.json
# Ensure special characters are escaped properly
# Test API key on provider's website
```

#### Nuclei Not Found
```bash
# Install Nuclei for template scanning (optional)
go install -v github.com/projectdiscovery/nuclei/v3/cmd/nuclei@latest
```

## 📊 Performance

### Scan Times (Approximate)
| Module | Fast | Normal | Thorough |
|--------|------|--------|----------|
| Recon | 30s | 60s | 120s |
| Vuln | 45s | 90s | 180s |
| Defence | 20s | 40s | 80s |
| SIEM | 15s | 30s | 60s |
| **Total** | ~2min | ~4min | ~8min |

## 🤝 Contributing

We welcome contributions! 

### How to Contribute
1. Fork the repository
2. Create feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Submit pull request

### Contribution Areas
- 🐛 Bug fixes
- ✨ New features
- 📖 Documentation
- 🎨 UI improvements
- 🔧 Performance optimization

## 📄 License

This project is licensed under the MIT License. See [LICENSE](LICENSE) file for details.

## 👨‍💻 Author & Credits

**Developer**: Tudorache Flavius Robert  
**Project**: SecuritateIT.ro - Cybersecurity Final Project  
**Institution**: Final Year Project  
**Date**: April 2026

### Acknowledgments
- **Nmap Project** - Port scanning engine
- **NIST NVD** - CVE database
- **WPScan** - WordPress vulnerability data
- **VirusTotal** - Malware detection
- **ProjectDiscovery** - Nuclei templates
- **Rich Library** - Beautiful CLI output
- **Chart.js** - Data visualization

## 📞 Support & Contact

- 📧 **Email**: your-email@example.com
- 🐛 **Issues**: [GitHub Issues](https://github.com/yourusername/cyberdefence-platform/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/yourusername/cyberdefence-platform/discussions)
- 📖 **Documentation**: See `/docs` folder

## 🗺️ Roadmap

### v3.1 (Planned)
- [ ] REST API wrapper (Flask/FastAPI)
- [ ] Database persistence
- [ ] User authentication
- [ ] Multi-user support
- [ ] Scheduled scans
- [ ] Email notifications

### v3.2 (Planned)
- [ ] Mobile app (React Native)
- [ ] Real-time collaboration
- [ ] Custom scan templates
- [ ] Advanced filtering
- [ ] Data export (CSV, JSON, PDF)

### v3.3 (Planned)
- [ ] Machine learning threat detection
- [ ] Automated remediation
- [ ] AI-powered recommendations
- [ ] Compliance reporting (GDPR, ISO 27001, etc.)
- [ ] Industry benchmarking

## 📈 Statistics

- **Lines of Code**: 2500+ (backend) + 1500+ (frontend)
- **Modules**: 10 core scanning modules
- **Data Sources**: 6 real security APIs
- **API Integrations**: 5+ security platforms
- **Templates**: 92+ vulnerability templates
- **Security Checks**: 40+ individual tests
- **Documentation**: 1000+ lines

## ⭐ Support This Project

If you find CyberDefence helpful:
- ⭐ Star this repository
- 🔗 Share with your network
- 🐛 Report bugs and suggest features
- 🤝 Contribute code improvements
- 📝 Improve documentation

## 🔗 Related Projects

- [Nuclei](https://github.com/projectdiscovery/nuclei) - Template scanning engine
- [Nmap](https://github.com/nmap/nmap) - Port scanning
- [OWASP](https://owasp.org/) - Security guidelines
- [CIS Benchmarks](https://www.cisecurity.org/) - Security standards

## 📋 Changelog

### v3.0 (Current)
- ✅ 10 core modules implemented
- ✅ 5 API integrations
- ✅ Professional frontend
- ✅ Full PDF report generation
- ✅ SIEM log analysis
- ✅ 92+ vulnerability templates
- ✅ Real VirusTotal integration
- ✅ Auto & Custom scan modes

### v2.0
- Basic vulnerability scanning
- Simple CLI interface
- Manual report generation

### v1.0
- Initial release
- Core scanning functionality

## 📚 Additional Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [CVSS Calculator](https://www.first.org/cvss/calculator/3.1)
- [CWE/SANS Top 25](https://cwe.mitre.org/top25/)
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework/)

---

<div align="center">

**Made with ❤️ for the cybersecurity community**

[⬆ Back to Top](#-cyberdefence-analyst-platform-v30)

</div>
