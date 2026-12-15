# KCD SF Bay Area 2027 website

Single-page site for **KCD SF Bay Area 2027** (June 15, 2027, Computer History Museum, Mountain View, CA), served at **https://kcdsfbayarea.com** via GitHub Pages.

Plain HTML/CSS/JS, no build step. Open `index.html` in a browser to preview.

## Editing

| What | Where |
| --- | --- |
| Sponsorship Prospectus | Canva link in `LINKS.prospectus` (`assets/js/main.js`) and the `data-link="prospectus"` hrefs in `index.html` |
| Tickets / CFP links | `LINKS` at the top of `assets/js/main.js` |
| CFP links | Hide automatically after the CFP closes (end of Mar 1, 2027). To remove sooner, delete elements with class `cfp-only` in `index.html`. |
| Key dates | `#timeline` in `index.html` (statuses update automatically) |
| Past sponsors / partners | `SPONSORS` and `PARTNERS` in `assets/js/main.js` |
| 2026 photos | `assets/img/2026/` (resized to 1600px) |

Sponsor logos are in `assets/img/sponsors/` (downloaded from the CNCF community event pages). If a logo fails to load, the sponsor name shows instead.

## Deploying (one-time setup)

1. **Repository visibility:** GitHub Pages on a private repo needs a paid plan (GitHub Team/Enterprise for an organization). Either make this repo public or upgrade the org.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions.** The workflow in `.github/workflows/pages.yml` deploys on every push to `main`.
3. **Settings → Pages → Custom domain:** enter `kcdsfbayarea.com`, save, and tick **Enforce HTTPS** once the certificate is issued. (The `CNAME` file holds the same domain.)
4. Recommended: verify the domain for the organization (Org settings → Pages → Add a domain) to prevent takeover.

### DNS records for kcdsfbayarea.com

| Type | Host | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | kcdsfbayarea.github.io |

Remove any other A/AAAA/CNAME records on `@` and `www` (e.g. registrar parking).
