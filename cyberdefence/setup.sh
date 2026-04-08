#!/bin/bash
# CYBERDEFENCE ANALYST PLATFORM v3.0
# Setup script for Kali Linux
# by Tudorache Flavius Robert | SecuritateIT.ro

echo "============================================"
echo "  CyberDefence Platform v3.0 — Kali Setup"
echo "============================================"

# Update pip
echo "[*] Updating pip..."
pip3 install --upgrade pip --break-system-packages

# Install dependencies
echo "[*] Installing Python dependencies..."
pip3 install requests rich fpdf2 python-nmap --break-system-packages

# Check Nmap is installed
if command -v nmap &> /dev/null; then
    echo "[✓] Nmap is already installed"
else
    echo "[*] Installing Nmap..."
    sudo apt-get install -y nmap
fi

# Create data directories
echo "[*] Creating data directories..."
mkdir -p data/recon data/vuln data/defence data/siem data/policies data/reports

# Set permissions
chmod +x cyberdefence_platform_v3.py

echo ""
echo "============================================"
echo "  Setup complete!"
echo "============================================"
echo ""
echo "BEFORE RUNNING:"
echo "  1. Open config.json"
echo "  2. Replace YOUR_WPSCAN_API_KEY_HERE with your WPScan API key"
echo "     (Get it free at: https://wpscan.com/profile)"
echo ""
echo "TO RUN:"
echo "  sudo python3 cyberdefence_platform_v3.py"
echo ""
echo "NOTE: sudo is required for Nmap port scanning"
echo "============================================"
