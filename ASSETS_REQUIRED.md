# Assets Required — Mithali Kunder Portfolio (Next.js)

This checklist lists the media and document assets referenced by the portfolio.

---

## Folder Structure

```text
Portfolio/
├── src/
│   ├── app/
│   ├── components/
│   └── data/
├── public/
│   ├── images/
│   │   └── profile/
│   │       └── profile.png          (Provided)
│   └── resume/
│       └── resume.pdf               (Required for Resume download link)
└── ASSETS_REQUIRED.md
```

---

## Asset Status

| Section | Item | Status | Exact Folder & Filename | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Hero** | Profile photograph | **Provided** | `public/images/profile/profile.png` | Rendered dead-center over the `MITHALI` background word. |
| **Top Navigation** | Resume PDF | **Needed** | `public/resume/resume.pdf` | Served at `/resume/resume.pdf` from the single Resume link in the top navigation bar. |
