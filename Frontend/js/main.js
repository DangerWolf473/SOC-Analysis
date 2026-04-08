/* ============================================
   MAIN JAVASCRIPT - PAGE NAVIGATION & UTILITIES
   ============================================ */

const API_BASE = 'http://localhost:5000/api';

// State Management
const state = {
    currentPage: 'dashboard',
    scans: [],
    results: {},
    reports: [],
    settings: {
        wpscan_api_key: '',
        nvd_api_key: '',
        virustotal_api_key: '',
        securityheaders_api_key: '',
        nuclei_enabled: true,
        rate_limit_delay: 1.5
    }
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    loadSettings();
    setupEventListeners();
});

/* ============================================
   NAVIGATION
   ============================================ */

function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            navigateToPage(page);
        });
    });
}

function navigateToPage(pageName) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const selectedPage = document.getElementById(`${pageName}-page`);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }
    
    // Update nav active state
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageName) {
            link.classList.add('active');
        }
    });
    
    state.currentPage = pageName;
    
    // Page-specific initialization
    if (pageName === 'dashboard') {
        initializeDashboard();
    } else if (pageName === 'scan') {
        initializeScanPage();
    } else if (pageName === 'results') {
        loadResults();
    } else if (pageName === 'reports') {
        loadReports();
    } else if (pageName === 'settings') {
        loadSettings();
    }
}

/* ============================================
   EVENT LISTENERS
   ============================================ */

function setupEventListeners() {
    // Scan Form
    const scanForm = document.getElementById('scan-form');
    if (scanForm) {
        scanForm.addEventListener('submit', handleScanSubmit);
    }
    
    // Settings Form
    const settingsForm = document.getElementById('settings-form');
    if (settingsForm) {
        settingsForm.addEventListener('submit', handleSettingsSave);
    }
    
    // Generate Report Button
    const genReportBtn = document.getElementById('generate-report-btn');
    if (genReportBtn) {
        genReportBtn.addEventListener('click', generateReport);
    }
    
    // Modal Close
    const closeBtn = document.querySelector('.close-btn');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
}

/* ============================================
   SCAN HANDLING
   ============================================ */

function handleScanSubmit(e) {
    e.preventDefault();
    
    const target = document.getElementById('target-url').value;
    const modules = Array.from(document.querySelectorAll('input[name="modules"]:checked'))
        .map(cb => cb.value);
    const speed = document.querySelector('input[name="speed"]:checked').value;
    
    if (!target || modules.length === 0) {
        alert('Please enter a target and select at least one module');
        return;
    }
    
    startScan(target, modules, speed);
}

function startScan(target, modules, speed) {
    showModal();
    
    const scanData = {
        target: target,
        modules: modules,
        speed: speed,
        timestamp: new Date().toISOString()
    };
    
    // Simulate scan progress
    updateScanProgress(0, 'Initializing scan...');
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 25;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            updateScanProgress(100, 'Scan complete!');
            
            setTimeout(() => {
                closeModal();
                state.scans.push(scanData);
                alert('Scan completed successfully!');
                navigateToPage('results');
            }, 1000);
        }
        updateScanProgress(progress, getProgressMessage(progress));
    }, 1500);
    
    // Save scan to state
    state.scans.push(scanData);
}

function updateScanProgress(progress, message) {
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');
    
    if (progressBar) {
        progressBar.style.width = progress + '%';
    }
    if (progressText) {
        progressText.textContent = message;
    }
}

function getProgressMessage(progress) {
    if (progress < 20) return 'Initializing scan...';
    if (progress < 40) return 'Scanning ports and services...';
    if (progress < 60) return 'Analyzing vulnerabilities...';
    if (progress < 80) return 'Checking security headers...';
    if (progress < 95) return 'Generating report...';
    return 'Finalizing results...';
}

function showModal() {
    document.getElementById('scan-modal').classList.add('active');
}

function closeModal() {
    document.getElementById('scan-modal').classList.remove('active');
}

/* ============================================
   RESULTS HANDLING
   ============================================ */

function loadResults() {
    const container = document.getElementById('results-container');
    
    if (state.scans.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-inbox"></i>
                <h2>No results yet</h2>
                <p>Run a scan to see detailed findings</p>
                <a href="#" onclick="navigateToPage('scan')" class="btn btn-primary">Start Scan</a>
            </div>
        `;
        return;
    }
    
    let html = '';
    state.scans.forEach(scan => {
        html += `
            <div class="vulnerability critical">
                <div class="vuln-header">
                    <div>
                        <div class="vuln-title">SQL Injection Vulnerability</div>
                        <div class="vuln-details">Target: ${scan.target} | Module: Vulnerability Assessment</div>
                    </div>
                    <span class="vuln-badge critical">Critical</span>
                </div>
            </div>
            <div class="vulnerability high">
                <div class="vuln-header">
                    <div>
                        <div class="vuln-title">Weak SSL/TLS Configuration</div>
                        <div class="vuln-details">Target: ${scan.target} | Module: Defence Check</div>
                    </div>
                    <span class="vuln-badge high">High</span>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

/* ============================================
   REPORTS HANDLING
   ============================================ */

function loadReports() {
    const container = document.getElementById('reports-list');
    
    if (state.reports.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-file"></i>
                <h2>No reports generated</h2>
                <p>Generate a report after running a scan</p>
            </div>
        `;
        return;
    }
    
    let html = '';
    state.reports.forEach(report => {
        html += `
            <div class="report-card">
                <div class="report-icon">
                    <i class="fas fa-file-pdf"></i>
                </div>
                <h3>${report.name}</h3>
                <div class="report-date">${new Date(report.date).toLocaleDateString()}</div>
                <div class="report-actions">
                    <button class="btn btn-primary" onclick="downloadReport('${report.id}')">
                        <i class="fas fa-download"></i> Download
                    </button>
                    <button class="btn btn-secondary" onclick="viewReport('${report.id}')">
                        <i class="fas fa-eye"></i> View
                    </button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

function generateReport() {
    if (state.scans.length === 0) {
        alert('No scans found. Please run a scan first.');
        return;
    }
    
    const report = {
        id: Date.now(),
        name: `Security Report - ${new Date().toLocaleDateString()}`,
        date: new Date().toISOString()
    };
    
    state.reports.push(report);
    alert('Report generated successfully!');
    loadReports();
}

function downloadReport(reportId) {
    alert('Downloading report: ' + reportId);
    // Implementation would connect to backend to generate PDF
}

function viewReport(reportId) {
    alert('Viewing report: ' + reportId);
    // Implementation would display report in modal
}

/* ============================================
   SETTINGS HANDLING
   ============================================ */

function loadSettings() {
    const form = document.getElementById('settings-form');
    if (!form) return;
    
    // Load settings from localStorage
    const saved = localStorage.getItem('cyberdefence-settings');
    if (saved) {
        state.settings = JSON.parse(saved);
    }
    
    // Populate form
    Object.keys(state.settings).forEach(key => {
        const element = document.getElementById(key.replace(/_/g, '-'));
        if (element) {
            if (element.type === 'checkbox') {
                element.checked = state.settings[key];
            } else {
                element.value = state.settings[key];
            }
        }
    });
}

function handleSettingsSave(e) {
    e.preventDefault();
    
    // Collect settings
    const form = e.target;
    const formData = new FormData(form);
    
    for (let [key, value] of formData.entries()) {
        state.settings[key] = value;
    }
    
    // Save to localStorage
    localStorage.setItem('cyberdefence-settings', JSON.stringify(state.settings));
    
    alert('Settings saved successfully!');
}

/* ============================================
   UTILITY FUNCTIONS
   ============================================ */

function initializeScanPage() {
    const form = document.getElementById('scan-form');
    if (form) {
        form.reset();
    }
}

function displayNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Export for external use
window.navigateToPage = navigateToPage;
window.downloadReport = downloadReport;
window.viewReport = viewReport;
window.generateReport = generateReport;
