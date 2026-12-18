# Mingyu Tian — Academic Website

A single-page academic website for **Mingyu Tian**, Ph.D. candidate in Planetary Science at The University of Hong Kong. It is a static site with no build step, no frameworks, and no external dependencies.

> **中文编辑指南：** [EDITING-GUIDE.md](EDITING-GUIDE.md)  
> 包含如何修改文字、论文、照片、CV、颜色，以及如何发布上线的详细步骤。

## Preview locally

Double-click `index.html`, or serve the folder locally:

```bash
cd mingyu-academic-site
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploy

Upload the contents of this folder to any static host:

- **GitHub Pages** — create a repository, upload the files, and set Pages to deploy from the main branch.
- **Netlify** — drag the folder onto the Netlify dashboard.
- **Cloudflare Pages** or **Vercel** — connect the repository with no build command and no output directory.

No server-side code is required.

## What to edit

| Item | Location |
| --- | --- |
| Page copy, sections, links | `index.html` |
| Colors, type, spacing, responsive layout | `styles.css` |
| Mobile menu, active navigation, scrolling reveals, email copy | `script.js` |
| Conference portrait | `assets/mingyu-tian-portrait.jpg` |
| Graduation portrait | `assets/mingyu-tian-graduation.jpg` |
| Orchestra photo | `assets/mingyu-tian-orchestra.jpg` |
| CV PDF | `assets/Mingyu_Tian_CV.pdf` |
| Favicon | `assets/favicon.svg` |
| Editing instructions (Chinese) | `EDITING-GUIDE.md` |

The CV is linked from the header, hero, and contact section. If you replace the CV, either keep the filename `assets/Mingyu_Tian_CV.pdf` or update all three links in `index.html`.

The two hero portraits are 4:5 crops of the supplied conference and graduation photographs. Keep replacement images at a 4:5 ratio, roughly 720 × 900 px or larger.

## Content sources

- CV supplied by Mingyu Tian (`CV_PhD.pdf`)
- ORCID record: <https://orcid.org/0009-0003-3998-9725>
- DOI links for all four publications

## Type and credits

- **Newsreader** and **Manrope** are licensed under the SIL Open Font License 1.1. License files are included in `assets/fonts/`.
- Icons are inline SVG.
- The site was designed as a self-contained static portfolio; no trackers, analytics, or external scripts are included.
