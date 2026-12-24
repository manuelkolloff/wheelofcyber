window.WHEEL_ELEMENTS = [
  {
    label: "CVE-2026-138442",
    description: "Pre-auth sandbox escape (CVSS 9.3) in the ServiceNow AI Platform, exploited as a zero-day. CISA added it to the KEV catalog with a December 25 patch deadline for federal agencies. Self-hosted instances must apply updates promptly.",
    reference: "https://www.securityweek.com/cisa-calls-for-urgent-patching-of-servicenow-flaw-exploited-as-zero-day/"
  },
  {
    label: "CVE-2026-145459",
    description: "SQL injection zero-day in Apple MobileBackup, fixed in iOS/iPadOS 27.3.1. Exploited in extremely sophisticated targeted spyware attacks against specific individuals. CISA added it to KEV with a December 25 deadline.",
    reference: "https://www.bleepingcomputer.com/news/security/apple-patches-mobilebackup-zero-day-flaw-exploited-in-attacks/"
  },
  {
    label: "CVE-2026-131524",
    description: "CVSS 10.0 heap buffer overflow in the VPN web server of Cisco Secure Firewall ASA and FTD, allowing unauthenticated RCE as root. Actively exploited since November 2026; patches available, no workarounds.",
    reference: "https://www.bleepingcomputer.com/news/security/cisco-warns-of-max-severity-asa-ftd-firewall-flaw-exploited-in-attacks/"
  },
  {
    label: "CVE-2026-145693",
    description: "Microsoft Exchange Server Outlook on the web zero-day (CVSS 9.3), fixed in December Patch Tuesday. Exploited in attacks on US federal, state and local government agencies; CISA ordered mitigation under BOD 26-04.",
    reference: "https://vulnerable.now/CVE-2026-145693"
  },
  {
    label: "CVE-2026-142383",
    description: "Path traversal auth bypass (CVSS 9.8) in the FortiWeb management GUI. Attackers plant backdoor admin accounts that survive patching and steal configuration files with credentials for protected applications. Public PoC available.",
    reference: "https://www.decryptiondigest.com/blog/fortiweb-cve-2026-142383-auth-bypass-backdoor-admin"
  },
  {
    label: "NemesIIS",
    description: "Self-spreading worm exploits a pre-auth RCE (CVE-2026-142748, CVSS 9.8) in classic ASP.NET on Microsoft IIS to mass-infect internet-facing servers. Persistence includes backdoor accounts and tunneling tools.",
    reference: "https://fieldeffect.com/blog/mass-exploitation-nemesiis-cve-2026-142748"
  },
  {
    label: "Dirty Wrap",
    description: "Local privilege escalation flaw (CVE-2026-145930, CVSS 7.8) in the Linux kernel, unpatched for about 8 years. A public exploit gives unprivileged users root within seconds on major distributions.",
    reference: "https://arstechnica.com/gadgets/2026/12/dirty-wrap-is-the-latest-in-a-string-of-linux-kernel-vulnerabilities/"
  },
  {
    label: "CVE-2026-114015",
    description: "Certificate validation flaw in BoringSSL (CVSS 8.1), patched across all current Apple advisories. A privileged network attacker could intercept or spoof encrypted traffic; researchers estimate the bug existed since 2018.",
    reference: "https://cyberscoop.com/apple-patches-ios-27-3-1-zero-day-cve-2026-145459-mobilebackup/"
  },
  {
    label: "Hong Kong brokers",
    description: "Hong Kong's securities regulator warns that suspected attacks on brokerages via a Microsoft IIS vulnerability may have led to unauthorized trades in client accounts. Firms ordered to patch and report suspicious transactions.",
    reference: "search-result://news-ZjmU1YS3"
  },
  {
    label: "Sompo breach",
    description: "A vendor breach puts up to 27.57 million Sompo customer records at risk, one of several major retail and financial incidents this week (Fnac Darty, E. Leclerc, Voya Financial, HMRC).",
    reference: "https://www.securityweek.com/apple-resolves-ios-zero-day-linked-to-highly-targeted-attack/"
  }
];

window.WHEEL_TARGET = "CVE-2026-138442";
