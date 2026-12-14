# Reddit Open-Source / Privacy / OSINT Launch Kit

> **Target Subreddits:** `r/opensource`, `r/privacy`, `r/OSINT`, `r/korea` (post ONLY in 1–2 relevant subreddits with genuine value; never spam or cross-post simultaneously).

---

## 1. For `r/opensource` & `r/privacy`

### Title
`I open-sourced a zero-telemetry MV3 Chrome extension for local SHA-256 webpage evidence capture, live ICANN RDAP hosting lookup, DMCA/takedown drafting, and 30-day .ics deadline tracking (+ CC-BY-4.0 dataset of 44 Korean/global takedown portals)`

### Body
```markdown
Hi everyone,

People dealing with online doxxing, defamation, non-consensual content, or copyright theft often struggle with two problems:
1. Preserving clean local evidence with timestamps/hashes without uploading sensitive pages to third-party servers.
2. Figuring out the real registrar/hosting abuse channel (especially behind Cloudflare/overseas registrars) and tracking statutory deadlines (e.g., 10 business days for DMCA counter-notices, or 30 days for Korean Network Act Art. 44-2 temporary takedowns).

We built and open-sourced two things under **MIT / CC-BY-4.0**:

- **Zero-Telemetry MV3 Chrome Extension (`chrome-extension/`):**
  - Minimal permissions: `activeTab`, `downloads`, and `https://rdap.org/*` only. No background tracking, no remote scripts, no login, zero data sent to our servers.
  - Captures visible tab PNG + generates a local JSON evidence receipt with UTC/KST timestamp and Web Crypto API `SHA-256` hash.
  - Runs live client-side ICANN RDAP queries (`rdap.org`) to detect registrar, nameservers, Cloudflare/AWS/GCP infrastructure, and published abuse emails.
  - Generates pre-filled English DMCA (`17 U.S.C. § 512(c)(3)`) or Korean statutory takedown notices and exports RFC 5545 `.ics` calendar reminders.

- **Open Dataset (`CC-BY-4.0`, CSV/JSON + `CITATION.cff` + `datapackage.json`):**
  - 44 verified domestic (South Korea) and global official takedown/abuse reporting portals + 34 standardized digital-rights glossary definitions.

**GitHub Repo:** https://github.com/sinhokang123/kr-digital-reputation-checklist
**Interactive Web Tools (No Login / Zero Storage):** https://www.aboutusforyou.com/tools

Disclaimer: This is a lawful self-help & evidence documentation utility; actual takedown outcomes depend on each platform's independent review and applicable law. Would love technical security/privacy reviews or PRs for additional global platforms!
```

---

## 2. For `r/OSINT`

### Title
`Open-Source MV3 Extension + CC-BY-4.0 Dataset: 1-Click Local SHA-256 Web Evidence Receipt, Client-Side ICANN RDAP Registrar/CDN Lookup, and 44 Official Abuse/Takedown Portals (KR + Global)`

### Body
```markdown
Sharing a lightweight MIT-licensed MV3 extension and CC-BY-4.0 dataset built for lawful online abuse/takedown workflows and OSINT evidence hygiene:

- **Local SHA-256 capture:** Saves visible tab PNG + JSON receipt with UTC/KST timestamp and SHA-256 digests computed locally via `crypto.subtle.digest` (zero remote upload).
- **Client-side ICANN RDAP lookup:** Queries `rdap.org/domain/{domain}` directly from the browser to surface registrar, abuse vCard emails, nameservers, and Cloudflare/AWS/GCP CDN hints.
- **44 Official Takedown Portals (CSV + JSON + Frictionless DataPackage):** Covers major global networks (YouTube, X, Instagram, TikTok, Google, Bing, Wayback Machine) plus South Korean platforms (Naver, Kakao/Daum, DCInside, Namuwiki, Blind, Jobplanet, etc.).

Repo & dataset: https://github.com/sinhokang123/kr-digital-reputation-checklist
Live web RDAP & portal directory (by AboutUs Korea): https://www.aboutusforyou.com/url-diagnosis
```
