<div align="center">

<!-- Upload omniafore-github-banner.svg to assets/banner.svg in this repo -->
<a href="https://omniafore.github.io/Portfolio/">
  <img src="./assets/banner.svg" alt="OMNIAFORE Portfolio Banner" width="100%" />
</a>

<br /><br />

<p>
  <a href="https://omniafore.github.io/Portfolio/">
    <img src="https://img.shields.io/badge/View_Live_Site-2563EB?style=for-the-badge&logo=githubpages&logoColor=white" alt="View Live Site" />
  </a>
  <img src="https://img.shields.io/badge/HTML5_%2B_Tailwind-05070A?style=for-the-badge&logo=tailwindcss&logoColor=60A5FA" alt="HTML5 and Tailwind" />
  <img src="https://img.shields.io/badge/60fps_Canvas_Motion-05070A?style=for-the-badge&logo=html5&logoColor=white" alt="60fps Canvas Motion" />
  <img src="https://img.shields.io/badge/Zero_Build_Deploy-059669?style=for-the-badge" alt="Zero Build Deploy" />
</p>

</div>

---

### Overview

This repository hosts the official web showcase for **OMNIAFORE — Digital Experience Lab**, deployed via GitHub Pages at **[omniafore.github.io/Portfolio](https://omniafore.github.io/Portfolio/)**.

Built as a lightweight, zero-build static web application, it pairs an obsidian-and-azure editorial aesthetic with real-time HTML5 Canvas motion, adaptive Light & Dark modes, and a direct Google Sheets inquiry pipeline.

---

### Key Features

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>Faceted ∀ Identity &amp; Typography</strong><br />
      Custom architectural universal-quantifier emblem paired with <em>Inter</em> and italic <em>Instrument Serif</em> headlines.
    </td>
    <td width="50%" valign="top">
      <strong>Dual-Canvas 60fps Motion</strong><br />
      Dedicated <strong>Orbital Vortex</strong> hero animation that smoothly crossfades into <strong>Silk Waves</strong> across the rest of the page.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>Adaptive Light &amp; Dark Mode</strong><br />
      One-click navbar toggle with persistent theme state and tailored canvas stroke rendering for both obsidian dark and alabaster light surfaces.
    </td>
    <td width="50%" valign="top">
      <strong>Dual-Tab Contact Hub</strong><br />
      Direct <strong>Send Email</strong> (<code>omniafore@gmail.com</code>) plus a structured <strong>Submit Inquiry</strong> form connected to Google Sheets via Apps Script.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>Interactive Project Showcase</strong><br />
      Filterable 2×2 visual gallery with case-study modal previews and one-click service pre-selection.
    </td>
    <td width="50%" valign="top">
      <strong>Mobile, Tablet &amp; iOS Ready</strong><br />
      Responsive 1/2/3-column grids, collapsible mobile drawer, <code>viewport-fit=cover</code> safe-area support, <code>svh</code> hero sizing, and 16px mobile inputs.
    </td>
  </tr>
</table>

---

### Repository Structure

```text
Portfolio/
├── index.html              # Complete single-file application (markup, theme CSS, canvas engine)
├── assets/
│   ├── banner.svg          # Repository hero banner
│   ├── web-dev.jpg         # Website Development visual
│   ├── video-editing.jpg   # Video Editing & Animation visual
│   ├── graphic-design.jpg  # Graphic Design & Visuals visual
│   ├── custom-software.jpg # Custom Software & Platforms visual
│   ├── ai-automation.jpg   # AI & Business Automation visual
│   └── digital-suite.jpg   # Full Digital Suite & Consulting visual
├── google-apps-script.gs   # Google Apps Script webhook for inquiry logging
└── README.md
```

---

### Deployment & Setup

1. **Deploy on GitHub Pages**
   - Upload `index.html` and `assets/` to the root of the `main` branch.
   - Open **Settings → Pages**, set Source to **Deploy from a branch** (`main` / `/ (root)`), and save.

2. **Connect Google Sheets for Inquiries**
   - Open your target Google Sheet and go to **Extensions → Apps Script**.
   - Paste `google-apps-script.gs` and deploy via **Deploy → New deployment → Web app** (*Execute as: Me*, *Who has access: Anyone*).
   - Copy the Web App URL and paste it into `const GOOGLE_SHEETS_WEB_APP_URL = '';` in `index.html`.

3. **Customize Projects**
   - Swap screenshots inside `assets/` and edit the `PROJECTS` array in `index.html` to add live client URLs and case studies.

---

<div align="center">

**[Live Website](https://omniafore.github.io/Portfolio/)** &nbsp;·&nbsp; **[omniafore@gmail.com](mailto:omniafore@gmail.com)** &nbsp;·&nbsp; **[@Omniafore](https://github.com/Omniafore)**

</div>
