window.WHEEL_ELEMENTS = [
  {
    label: "CVE-2026-131524",
    description: "Cisco warns of a maximum-severity (CVSS 10.0) pre-auth RCE in Secure Firewall ASA/FTD VPN web server, actively exploited since November 2026. Fixes were shipped via the September 2026 hardening advisory.",
    reference: "https://www.bleepingcomputer.com/news/security/cisco-warns-of-max-severity-asa-ftd-firewall-flaw-exploited-in-attacks/"
  },
  {
    label: "CVE-2026-145459",
    description: "Apple patches an exploited iOS/iPadOS zero-day (SQL injection in MobileBackup) used in highly targeted, spyware-style attacks against civil society. Fixed in iOS/iPadOS 27.3.1; CISA added it to KEV on Dec 22.",
    reference: "https://www.bleepingcomputer.com/news/security/apple-patches-mobilebackup-zero-day-flaw-exploited-in-attacks/"
  },
  {
    label: "CVE-2026-138442",
    description: "ServiceNow AI Platform unsafe reflection vulnerability added to CISA KEV on Dec 22 after confirmed in-the-wild exploitation. US federal remediation deadline is Dec 25.",
    reference: "https://www.ipcrime.com/2026/12/22/cisa-kev-2026-12-22-2-exploited-vulnerabilities"
  },
  {
    label: "Storm-3429 / Ivanti ITSM",
    description: "Microsoft links an AI-assisted campaign (Storm-3429) to stolen Ivanti ITSM integration credentials used against Microsoft 365/Entra tenants. Ivanti suspended its cloud ITSM service to contain the incident.",
    reference: "https://thehackernews.com/2026/12/ivanti-takes-cloud-itsm-offline-after.html"
  },
  {
    label: "CVE-2026-120017",
    description: "Max-severity (CVSS 10.0) SAML 2.0 authentication bypass in SAP NetWeaver AS ABAP, under automated exploitation detected by Onapsis. Added to CISA KEV Dec 16; fix in SAP Security Note 3849308.",
    reference: "https://pasqualepillitteri.it/en/news/44695/sap-netweaver-saml-flaw-cve-2026-120017-exploited"
  },
  {
    label: "Mitel MiCollab",
    description: "Mitel details eight exploited MiCollab/MiVB SVI flaws, including an arbitrary file upload RCE (CVE-2026-146868, CVSS 9.9) and pre-auth command injection (CVE-2026-146888). CISA added all eight to KEV.",
    reference: "https://www.securityweek.com/mitel-details-eight-exploited-micollab-flaws-as-cisa-sounds-alarm/"
  },
  {
    label: "CVE-2026-152654",
    description: "SonicWall patches a critical (CVSS 9.8) management API authentication bypass in SMA 1000 Series firmware 12.4.x. Exploitation attempts have been observed; upgrade to the provided platform hotfix.",
    reference: "https://cve.armis.com/CVE-2026-152654"
  },
  {
    label: "CVE-2026-52910",
    description: "Linux kernel race condition in BPF reuseport (use-after-free) enables local root code execution; targeted in LLM-assisted attacks against Ubuntu 24.04 per CrowdStrike. Added to CISA KEV with forensic triage required.",
    reference: "https://www.securityweek.com/linux-kernel-flaw-targeted-in-llm-assisted-attacks-added-to-cisa-kev/"
  },
  {
    label: "SafePay vs Apple",
    description: "Ransomware group SafePay claims a breach of Apple, alleging theft of internal blueprints and records, and threatens mass leaks. Apple has not confirmed the claim; earlier claims involved supplier compromises.",
    reference: "https://appleinsider.com/articles/26/12/22/hackers-extorting-apple-threaten-mass-leaks-if-they-arent-paid"
  },
  {
    label: "Yazio Breach",
    description: "German nutrition app Yazio reports a data breach affecting 26.5 million users. Notification to users went out Dec 22; scope of exposed fields per company statement.",
    reference: "https://securityaffairs.com/206212/data-breach/yazio-data-breach-impacts-26-5-million-users.html"
  }
];

window.WHEEL_TARGET = "CVE-2026-131524";
