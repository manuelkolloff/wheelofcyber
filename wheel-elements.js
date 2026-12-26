window.WHEEL_ELEMENTS = [
  {
    label: "CVE-2026-138442",
    description: "Pre-auth sandbox escape (CVSS 9.3) in the ServiceNow AI Platform, exploited as a zero-day for unauthenticated RCE on unpatched self-hosted instances. CISA KEV-listed with a December 25 federal deadline; hosted instances were patched by ServiceNow.",
    reference: "https://www.securityweek.com/cisa-calls-for-urgent-patching-of-servicenow-flaw-exploited-as-zero-day/"
  },
  {
    label: "CVE-2026-145459",
    description: "Apple MobileBackup zero-day (iOS/iPadOS 27.3.1): a crafted SQLite database can lead to arbitrary code execution. Apple says it may have been exploited in an extremely sophisticated attack against specific targeted individuals; KEV-listed on December 22. No documented fix yet for devices that cannot run iOS 27.",
    reference: "https://socradar.io/blog/cve-2026-145459-apple-mobilebackup-zero-day/"
  },
  {
    label: "Trellix HX zero-days",
    description: "Three critical flaws in Trellix HX endpoint security appliances (CVE-2026-13403 SSRF to unauthenticated RCE, CVE-2026-107105 and CVE-2026-107101 auth bypass) exploited as zero-days against internet-exposed HX systems. Patches shipped from December 7 with automatic appliance updates from December 12.",
    reference: "https://www.securityweek.com/critical-trellix-vulnerabilities-linked-to-zero-day-attacks/"
  },
  {
    label: "CVE-2026-156441",
    description: "Quantum CatDV Server missing-authentication flaw lets attackers create rogue admin accounts; a companion SQL injection (CVE-2026-156442) is also KEV-listed, with exploitation confirmed against version 10. Fixed in 10.8.1; CISA deadline December 26.",
    reference: "https://www.cisa.gov/news-events/alerts/2026/12/23/cisa-adds-four-known-exploited-vulnerabilities-catalog"
  },
  {
    label: "CVE-2026-125615",
    description: "OS command injection in Six Apart Movable Type, KEV-listed on December 23 together with an observable-discrepancy flaw (CVE-2026-144980). Both actively exploited; federal agencies must patch by December 26.",
    reference: "https://www.cisa.gov/news-events/alerts/2026/12/23/cisa-adds-four-known-exploited-vulnerabilities-catalog"
  },
  {
    label: "CVE-2026-147577",
    description: "Critical authentication bypass (CWE-287) in Fortinet FortiManager and FortiAnalyzer administrative interfaces, actively exploited and tracked under FG-IR-26-290. Fortinet only marked CVE-2026-142383 (FortiWeb path traversal, CVSS 9.8) as exploited on December 18, two days after CISA.",
    reference: "https://www.bleepingcomputer.com/news/security/infratrust-warns-of-exploited-network-device-flaws-ai-powered-attacks/"
  },
  {
    label: "CVE-2026-131524",
    description: "Heap buffer overflow (CVSS 10.0) in the VPN web server of Cisco Secure Firewall ASA/FTD, allowing unauthenticated root RCE; exploited since November. Part of Eclypsium's December InfraTrust list of seven exploited edge-appliance flaws (Fortinet, F5, Cisco, Citrix, Palo Alto).",
    reference: "https://techbytes.app/posts/infratrust-warns-of-exploited-network-device-flaws-ai-powered-attacks/"
  },
  {
    label: "Storm-3429 Ivanti",
    description: "Microsoft links credential abuse in Ivanti IT Service Management (ITSM) Cloud environments with Entra ID integrations to a suspected AI-assisted campaign (Storm-3429). Attackers chain exposed credentials, API keys and misconfigurations to reach sensitive data; mostly opportunistic data-extortion activity.",
    reference: "https://thehackernews.com/2026/12/microsoft-links-ivanti-credential-abuse.html"
  },
  {
    label: "Mynaportal breach",
    description: "Japan's government service portal Mynaportal was taken offline after unauthorized access exposed data of around 300,000 people, mostly names and addresses. Disclosed December 25 amid a broader wave of attacks on Japanese organizations.",
    reference: "https://apnews.com/press-release/afp-japan-cyberattack-mynaportal"
  },
  {
    label: "Rajasthan ransomware",
    description: "The Indian state of Rajasthan took over 100 government websites offline on December 25 after detecting a suspected ransomware threat targeting Microsoft-based platforms as part of a global campaign. Core services like e-Mitra stayed online.",
    reference: "https://www.indiatoday.in/technology/news/story/rajasthan-government-pulls-plug-on-100-websites-amid-fears-of-ransomware-attack-3068639-2026-12-25"
  }
];

window.WHEEL_TARGET = "CVE-2026-138442";
