window.WHEEL_ELEMENTS = [
  {
    "label": "CVE-2026-131524",
    "description": "CVSS 10.0 VPN web server RCE in Cisco Secure Firewall ASA and FTD: unauthenticated attackers run code as root. Actively exploited, CISA KEV listing on Dec 16, no workaround available; Cisco advisory cisco-sa-asaftd-vpn-rce-r4rHZ4QV.",
    "reference": "https://www.hitcommunications.com/en-us/blog/cisco-asa-ftd-cve-2026-131524-vpn-rce-patch"
  },
  {
    "label": "CVE-2026-142748",
    "description": "NemesIIS: self-spreading worm exploits the critical classic ASP.NET RCE flaw (patched Dec 8) against internet-facing IIS servers. Thousands of servers compromised, ransomware (.sorry, Mallox) follows; patch plus reboot and machine key rotation required.",
    "reference": "https://shattered.io/nemesiis-worm-confirmed-seven-days-after-dec-8-patch-iis-aspnet-dec-19/"
  },
  {
    "label": "CVE-2026-145705",
    "description": "IIS2Bleed: HTTP.sys out-of-bounds read in Windows lets attackers steal ASP.NET machineKeys via crafted HTTP/2 or HTTP/3 range requests. Microsoft confirmed exploitation evidence on Dec 16; CISA KEV listing the same day.",
    "reference": "https://www.xalgorix.com/blog/weekly-appsec-threat-digest-dec-11-18-2026"
  },
  {
    "label": "CVE-2026-145459",
    "description": "Apple iOS zero-day in MobileBackup actively exploited: arbitrary code execution via crafted SQLite database. Fixed in iOS/iPadOS 27.3.1 released Dec 21; users should reboot after updating.",
    "reference": "https://securityonline.info/apple-ios-zero-day-cve-2026-145459-exploited/"
  },
  {
    "label": "CVE-2026-140097",
    "description": "Vite dev server flaw (CVSS 9.1) exploited to plant backdoors stealing Claude Code, Codex, Gemini CLI tokens, cloud secrets and SSH keys. Only exploitable when the dev server is network-exposed; CISA KEV listing on Dec 11.",
    "reference": "https://cybersecuritynews.com/critical-vite-flaw-exploited/"
  },
  {
    "label": "CVE-2026-151754",
    "description": "Unauthenticated OS command injection in Barracuda Email Security Gateway (CVSS 9.2) grants root, persistent files and log deletion. Barracuda confirmed exploitation of a limited number of appliances; fixed in 9.3.0.35057 or later.",
    "reference": "https://thehackernews.com/2026/12/hackers-exploit-critical-barracuda-flaw.html"
  },
  {
    "label": "CVE-2026-142383",
    "description": "Attackers exploit a critical FortiWeb flaw to plant rogue admin backdoors that survive patching and upgrades. Fortinet has released fixes; post-patch compromise checks on FortiWeb appliances are advised.",
    "reference": "https://thehackernews.com/2026/12/hackers-exploit-critical-barracuda-flaw.html"
  },
  {
    "label": "Mitel MiCollab",
    "description": "CISA added eight actively exploited Mitel MiCollab flaws (incl. command injection and file upload RCE) plus two Acronis Backup plugin bugs to KEV on Dec 18. Fixes in MiCollab 10.3 HF1; Mitel advisory MISA-2026-0015 confirms exploitation.",
    "reference": "https://www.ipcrime.com/2026/12/18/cisa-kev-2026-12-18-10-exploited-vulnerabilities"
  },
  {
    "label": "Fnac Darty",
    "description": "France's largest electronics retailer disclosed a cyberattack on Dec 21 that may have exposed customer contact data via an application vulnerability. Paris prosecutor's cybercrime unit is investigating; follows an E. Leclerc incident a day earlier.",
    "reference": "news-afp-20261221-5d1f5949"
  },
  {
    "label": "ECB bank attacks",
    "description": "ECB warns cyberattacks on European financial institutions doubled in 2026 (90 incidents reported) and advises households to keep emergency cash. Supervisor links the rise to AI-accelerated attacks and calls for a dedicated EU cyber authority.",
    "reference": "news-afp-20261221-2b3d572c"
  }
];

window.WHEEL_TARGET = "CVE-2026-131524";
