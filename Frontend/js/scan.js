/* ============================================
   SCAN PAGE JAVASCRIPT
   ============================================ */

// This file handles scan-specific functionality
// Main scan logic is in main.js

document.addEventListener('DOMContentLoaded', () => {
    setupScanAutocomplete();
    setupModuleToggles();
});

/* ============================================
   AUTOCOMPLETE FOR TARGET URL
   ============================================ */

function setupScanAutocomplete() {
    const input = document.getElementById('target-url');
    if (!input) return;
    
    // Recent targets
    const recentTargets = [
        'example.com',
        'testphp.vulnweb.com',
        'platformait.ro',
        'scanme.nmap.org'
    ];
    
    input.addEventListener('input', () => {
        const value = input.value.toLowerCase();
        // Could implement autocomplete here
    });
}

/* ============================================
   MODULE SELECTION
   ============================================ */

function setupModuleToggles() {
    const autoScanCheckbox = document.querySelector('input[value="auto"]');
    if (!autoScanCheckbox) return;
    
    autoScanCheckbox.addEventListener('change', (e) => {
        const allCheckboxes = document.querySelectorAll('input[name="modules"]');
        const otherCheckboxes = Array.from(allCheckboxes).filter(cb => cb.value !== 'auto');
        
        if (e.target.checked) {
            otherCheckboxes.forEach(cb => {
                cb.checked = true;
                cb.disabled = true;
            });
        } else {
            otherCheckboxes.forEach(cb => {
                cb.disabled = false;
            });
        }
    });
}

/* ============================================
   SCAN SPEED PRESETS
   ============================================ */

const speedPresets = {
    fast: {
        timeout: 5,
        threads: 5,
        templates: ['basic']
    },
    normal: {
        timeout: 15,
        threads: 10,
        templates: ['basic', 'popular']
    },
    thorough: {
        timeout: 30,
        threads: 20,
        templates: ['all']
    }
};

/* ============================================
   VALIDATION
   ============================================ */

function validateTarget(target) {
    const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
    return urlRegex.test(target) || /^[\d\.]+$/.test(target.match(/[\d\.]+/)?.[0] || '');
}
