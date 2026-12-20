window.WHEEL_ELEMENTS = [
  {
    label: "CVE-2026-131524",
    description: "Cisco confirms active exploitation of a CVSS 10.0 pre-auth buffer flaw in the ASA/FTD VPN web server, giving root RCE without a VPN account. Fix already shipped in September 2026 hardening releases; no workaround.",
    reference: "https://cybersecuritynews.com/cisco-asa-and-ftd-0-day-flaw/"
  },
  {
    label: "CVE-2026-151754",
    description: "Barracuda ESG zero-day: unauthenticated command injection (CVSS 9.2) via email metadata in the web interface. Attackers gained root, wiped logs and persisted; CISA KEV deadline December 20, 2026.",
    reference: "https://www.securityweek.com/barracuda-warns-of-third-exploited-esg-vulnerability-since-november/"
  },
  {
    label: "CVE-2026-145693",
    description: "Exploited CVSS 9.3 zero-day XSS in Outlook on the web on on-premises Exchange Server SE. No permanent patch yet; Microsoft's Emergency Mitigation (CVE-2026-42897) via EOMT is the only protection.",
    reference: "https://socradar.io/blog/december-2026-patch-tuesday/"
  },
  {
    label: "CVE-2026-123903",
    description: "VMware vCenter vmdir improper authentication (CVSS 9.8), KEV-listed. An AI-assisted actor used a public PoC to gain vCenter SSO admin on an internet-facing appliance in Japan within days of disclosure.",
    reference: "https://thehackernews.com/2026/12/cisa-flags-critical-vmware-vcenter-and.html"
  },
  {
    label: "CVE-2026-142119",
    description: "ONLYOFFICE Workspace ViewState integrity flaw (CVSS 9.8) on Linux/Mono deployments allows unauthenticated RCE as the service account. Exploited as zero-day; PoC public; KEV-listed.",
    reference: "https://thehackernews.com/2026/12/cisa-flags-critical-vmware-vcenter-and.html"
  },
  {
    label: "CVE-2026-13403",
    description: "Trellix HX console flaw allows command execution without login; exploited per Dutch NCSC and ENISA. Trellix pushed automated hotfixes covering CVE-2026-13403, CVE-2026-107105 and CVE-2026-107101.",
    reference: "https://www.trellix.com/trust/security-advisory/"
  },
  {
    label: "CVE-2026-133146",
    description: "Ping Identity PingAM vulnerability added to the CISA KEV catalog on December 17, 2026, based on evidence of active exploitation; federal patch deadline applies.",
    reference: "https://shattered.io/cisa-kev-25-exploited-flaws-two-days-pingam-barracuda-drupal-dec-20/"
  },
  {
    label: "KEV-Batch 22",
    description: "CISA added 22 actively exploited flaws to the KEV catalog on December 16, including IIS2Bleed (CVE-2026-145705), SAP NetWeaver, FortiWeb, Veeam VSPC, F5 BIG-IP and Cisco bugs, most with a December 19 deadline.",
    reference: "https://securityonline.info/cisa-kev-catalog-22-exploited-flaws-cisco-sap-fortiweb/"
  },
  {
    label: "Alberta Azur",
    description: "Ransomware group Azur attacked the Canadian province of Alberta; around 350,000 people may be affected, including social insurance numbers, with an active extortion campaign.",
    reference: "https://socradar.io/data-breach/state-of-alberta-azur-ransomware-update-2026/"
  },
  {
    label: "NemesIIS",
    description: "NemesIIS campaign exploits Microsoft IIS/.NET flaw CVE-2026-142748 (CVSS 9.8) for initial access, now shifting from reconnaissance to Weaxor ransomware; Deloitte payroll breach exposed 390,000 employees.",
    reference: "https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/"
  }
];

window.WHEEL_TARGET = "CVE-2026-131524";
