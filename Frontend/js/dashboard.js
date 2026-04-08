/* ============================================
   DASHBOARD JAVASCRIPT
   ============================================ */

let vulnChart = null;
let historyChart = null;

function initializeDashboard() {
    updateDashboardStats();
    initializeCharts();
    loadRecentScans();
}

/* ============================================
   STATS UPDATES
   ============================================ */

function updateDashboardStats() {
    // Simulated data - in production, this would come from backend
    const stats = {
        critical: 2,
        high: 5,
        medium: 8,
        low: 3,
        score: 72
    };
    
    document.getElementById('critical-count').textContent = stats.critical;
    document.getElementById('high-count').textContent = stats.high;
    document.getElementById('medium-count').textContent = stats.medium;
    document.getElementById('security-score').textContent = stats.score;
}

/* ============================================
   CHARTS
   ============================================ */

function initializeCharts() {
    initializeVulnerabilityChart();
    initializeHistoryChart();
}

function initializeVulnerabilityChart() {
    const ctx = document.getElementById('vulnChart');
    if (!ctx) return;
    
    // Destroy existing chart
    if (vulnChart) {
        vulnChart.destroy();
    }
    
    vulnChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Critical', 'High', 'Medium', 'Low'],
            datasets: [{
                data: [2, 5, 8, 3],
                backgroundColor: [
                    '#dc2626',
                    '#f97316',
                    '#eab308',
                    '#10b981'
                ],
                borderColor: '#1a2332',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#e0e0e0',
                        font: {
                            size: 14,
                            weight: '600'
                        },
                        padding: 15,
                        usePointStyle: true
                    }
                }
            }
        }
    });
}

function initializeHistoryChart() {
    const ctx = document.getElementById('historyChart');
    if (!ctx) return;
    
    // Destroy existing chart
    if (historyChart) {
        historyChart.destroy();
    }
    
    historyChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Scans Completed',
                data: [3, 5, 4, 7, 6, 5, 4],
                borderColor: '#00d4ff',
                backgroundColor: 'rgba(0, 212, 255, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointRadius: 4,
                pointBackgroundColor: '#00d4ff',
                pointBorderColor: '#1a2332',
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: {
                        color: '#e0e0e0',
                        font: {
                            size: 14,
                            weight: '600'
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)',
                        drawBorder: false
                    },
                    ticks: {
                        color: '#9ca3af'
                    }
                },
                y: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)',
                        drawBorder: false
                    },
                    ticks: {
                        color: '#9ca3af',
                        stepSize: 2
                    },
                    beginAtZero: true
                }
            }
        }
    });
}

/* ============================================
   RECENT SCANS
   ============================================ */

function loadRecentScans() {
    const tbody = document.getElementById('scans-tbody');
    if (!tbody) return;
    
    const scans = [
        {
            target: 'example.com',
            module: 'Vulnerability',
            date: '2026-04-08 14:22',
            status: 'Complete',
            findings: 5
        },
        {
            target: 'testphp.vulnweb.com',
            module: 'Reconnaissance',
            date: '2026-04-08 12:15',
            status: 'Complete',
            findings: 12
        },
        {
            target: 'platformait.ro',
            module: 'Defence Check',
            date: '2026-04-08 10:45',
            status: 'Complete',
            findings: 3
        },
        {
            target: 'scanme.nmap.org',
            module: 'SIEM Analysis',
            date: '2026-04-08 09:30',
            status: 'Complete',
            findings: 8
        }
    ];
    
    if (scans.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center">No scans performed yet. Start a new scan to see results.</td></tr>';
        return;
    }
    
    tbody.innerHTML = scans.map(scan => `
        <tr>
            <td>${scan.target}</td>
            <td>
                <span class="badge">${scan.module}</span>
            </td>
            <td>${scan.date}</td>
            <td>
                <span class="status-badge success">${scan.status}</span>
            </td>
            <td>${scan.findings}</td>
        </tr>
    `).join('');
}

/* ============================================
   AUTO-REFRESH
   ============================================ */

// Auto-refresh dashboard every 30 seconds
setInterval(() => {
    if (state.currentPage === 'dashboard') {
        updateDashboardStats();
        loadRecentScans();
    }
}, 30000);
