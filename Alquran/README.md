# TKS Alfalah LLC - Alquran — website

Static site for **https://alquran.tksalfalah.com**. Plain HTML/CSS/JS with no build step, hosted on GitHub Pages.

## Files

| Path | What it is |
|---|---|
| `index.html` | Landing page: hero, courses, how it works, pricing, timings, about, safeguarding, FAQ, free-trial form, contact |
| `terms.html`, `refund-policy.html`, `privacy.html`, `safeguarding.html` | Legal pages that Wise and other payment providers check for |
| `css/styles.css` | All styles |
| `js/main.js` | Mobile menu and free-trial form (opens the visitor's email app, so no server is needed) |
| `assets/logo-mark.svg` | Round emblem (also used as the favicon) |
| `assets/logo-full.svg` | Emblem + wordmark, for documents and social profiles |
| `assets/hero-illustration.svg`, `assets/pattern.svg` | Hero artwork and background pattern |
| `CNAME` | Custom domain for GitHub Pages |

The Wise / trust checklist the site is built against is in `../WEBSITE_REQUIREMENTS.md` (internal; see note below).

## Deploy on GitHub Pages

The site lives in the `Alquran/` folder. The workflow `.github/workflows/pages.yml` at the repo root publishes only that folder.

1. Create a GitHub repository and push the repo to the `main` branch.
2. In the repository, open **Settings → Pages** and set *Source* to **GitHub Actions**. Every push that changes `Alquran/` then redeploys the site.
3. At your DNS provider for `tksalfalah.com`, add:
   ```
   Type: CNAME   Name: alquran   Value: <your-github-username>.github.io
   ```
4. Back in **Settings → Pages**, confirm the custom domain is `alquran.tksalfalah.com`, wait for the DNS check, then tick **Enforce HTTPS**.

If the DNS is on Cloudflare, set the record to **DNS only** (grey cloud) until GitHub has issued the certificate.

`../WEBSITE_REQUIREMENTS.md` contains internal Pakistan-time notes. It is outside `Alquran/`, so it is never published on the website. If the repo is public, it is still readable on GitHub itself.

## Before you contact Wise

- [ ] Add the US phone / WhatsApp number (search for `TODO` in `index.html`)
- [ ] Confirm that `info@tksalfalah.com` receives email
- [ ] Have the legal pages reviewed, especially refund terms and governing law
- [ ] Only keep payment badges for methods your Wise account actually accepts
- [ ] Site loads over HTTPS with no warnings

## Editing

Change the email address in one go by searching for `info@tksalfalah.com` across all files, including `js/main.js`. The header and footer are repeated in each HTML file, so update all five when changing them.
