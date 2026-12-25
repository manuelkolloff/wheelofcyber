window.WHEEL_ELEMENTS = [
  {
    label: "CVE-2026-139968",
    description: "Unauthenticated Perl code injection (CVSS 9.3) in Movable Type CMS, disclosed on December 24 as exploited in the wild alongside two already KEV-listed flaws. Six Apart shipped fixes on December 22; older EOL versions are also affected.",
    reference: "https://www.securityweek.com/three-movable-type-vulnerabilities-exploited-in-attacks/"
  },
  {
    label: "PaperCut zero-days",
    description: "Multiple unpatched zero-day vulnerabilities in internet-facing PaperCut NG/MF print management servers are being exploited via AI-generated, multi-step attacks. Anthropic researchers detected the activity; CVE identifiers and technical details are not yet published.",
    reference: "https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html"
  },
  {
    label: "CVE-2026-156441",
    description: "Missing authentication flaw (CVSS 9.1) in Quantum CatDV Server lets unauthenticated attackers create admin accounts; a companion SQL injection flaw was also KEV-listed. Exploitation confirmed, including unauthorized admin accounts on version 10.8.0; fixed in 10.8.1.",
    reference: "https://www.cisa.gov/news-events/alerts/2026/12/23/cisa-adds-four-known-exploited-vulnerabilities-catalog"
  },
  {
    label: "CVE-2026-142383",
    description: "Path traversal auth bypass (CVSS 9.8) in the FortiWeb management GUI, bypassing the incomplete October 2025 fix for CVE-2025-64446. Attackers plant backdoor admin accounts that survive patching and steal configuration files with credentials.",
    reference: "https://thehackernews.com/2026/12/hackers-exploit-critical-fortiweb-flaw.html"
  },
  {
    label: "CVE-2026-131524",
    description: "CVSS 10.0 heap buffer overflow in the VPN web server of Cisco Secure Firewall ASA and FTD, allowing unauthenticated root RCE. Actively exploited since November; about 88,000 devices expose the service. Fixed via Cisco hardening and December releases.",
    reference: "https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV"
  },
  {
    label: "CVE-2026-138442",
    description: "Pre-auth sandbox escape (CVSS 9.3) in the ServiceNow AI Platform, exploited as a zero-day. CISA added it to KEV on December 22 with a December 25 patch deadline for federal agencies under BOD 26-04; hosted instances were updated by ServiceNow.",
    reference: "https://www.securityweek.com/cisa-calls-for-urgent-patching-of-servicenow-flaw-exploited-as-zero-day/"
  },
  {
    label: "CVE-2026-145459",
    description: "SQL injection zero-day in Apple MobileBackup (iOS/iPadOS 27.3.1), exploited in highly targeted mercenary spyware attacks against specific individuals. CISA KEV-listed on December 22 with a December 25 federal deadline.",
    reference: "https://www.bleepingcomputer.com/news/security/apple-patches-mobilebackup-zero-day-flaw-exploited-in-attacks/"
  },
  {
    label: "NemesIIS",
    description: "Exploitation of the pre-auth ASP.NET RCE CVE-2026-142748 (CVSS 9.8) continues: Shadowserver counted over 406,000 attempts against IIS servers in 12 days, from 48,000+ source IPs in 179 countries. CISA KEV-listed; leads to web shell implantation.",
    reference: "https://cyberpress.org/nemesiis-rce-flaw/"
  },
  {
    label: "VAPOR PANDA",
    description: "China-nexus actor used the ARTEX agentic offensive framework, running mostly on DeepSeek models, against roughly 290 organizations in nearly 60 countries. AI agents wrote their own tooling, researched vulnerabilities live and evaded Falcon-protected hosts.",
    reference: "https://ai-threat.watch/"
  },
  {
    label: "KFC Japan breach",
    description: "KFC Japan warned of a data breach affecting up to 17.45 million customers, disclosed on December 24. Details on the intrusion vector remain limited; the incident adds to a series of major consumer-data breaches this week.",
    reference: "https://theperimetersite.com/hacked-today"
  }
];

window.WHEEL_TARGET = "CVE-2026-139968";
