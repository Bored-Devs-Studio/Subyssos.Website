# Subyssos website — subyssos.com

Marketing site for [Subyssos](https://play.google.com/store/apps/details?id=com.subyssos),
the local-first Android subscription manager. React 19 + Vite + TypeScript;
outputs a fully static bundle in `dist/`.

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build into dist/
npm run preview    # serve dist/ locally
```

## Routes

| Route      | Purpose                                              |
|------------|------------------------------------------------------|
| `/`        | Landing page (hero, features, FAQ, Play CTA)         |
| `/privacy` | Privacy Policy (the page linked from Google Play)    |
| `/terms`   | Terms of Service                                     |
| `/support` | Help, bug/feature contact, FAQ                       |

## Deploying

The build is portable (relative asset paths + SPA fallbacks for every host):

- **GitHub Pages (current setup).** This repo's Pages is configured as
  *deploy from branch* (`main` / `docs`), so the build outputs into **`docs/`**
  (see `vite.config.ts`). A workflow (`.github/workflows/deploy.yml`) builds
  and commits `docs/` on every push to `main` — pushing to main publishes the
  site. The previous static `policy/index.html` is superseded by the `/privacy`
  route; the legacy project URL
  (`bored-devs-studio.github.io/Subyssos.Website/…`) keeps working during
  migration because the router detects the sub-path prefix automatically.

  **Custom domain (`subyssos.com`, bought at Nominalia).** Configure DNS
  *first*, because adding the custom domain makes GitHub Pages redirect the
  `bored-devs-studio.github.io/Subyssos.Website/` URLs to it:
  - `subyssos.com` A records → `185.199.108.153`, `185.199.109.153`,
    `185.199.110.153`, `185.199.111.153`
  - `www.subyssos.com` CNAME → `bored-devs-studio.github.io`
  - Then in **Settings → Pages → Custom domain** enter `subyssos.com` and
    enforce HTTPS once the certificate is issued. Add `subyssos.com` to
    `public/CNAME` (and commit) to pin it in the repo afterwards. Do **not**
    add the `CNAME` file before DNS is pointed at GitHub — it auto-attaches the
    domain and breaks the legacy `github.io` URLs meanwhile.

- **Nominalia (or any Apache shared hosting).** Run `npm run build` and upload
  the **contents of `docs/`** (including `.htaccess`) via FTP/file manager to
  the domain's web root. `.htaccess` handles the SPA fallback for `/privacy`
  etc.

- **Netlify / Cloudflare Pages.** Build command `npm run build`, publish
  directory `docs`. `public/_redirects` handles the SPA fallback. On
  Cloudflare Pages you can also connect the Git repo and point the domain's
  nameservers or CNAME there instead of GitHub Pages.

After the domain is live, update the **Privacy policy URL** in the Google Play
Console to `https://subyssos.com/privacy`.

## Structure

```
index.html               meta/SEO/OG + Inter font + theme bootstrap
src/styles/theme.css     design tokens mirrored from the app's Compose theme
src/components/          Layout (header/footer), Logo, PlayBadge, phone mockups
src/pages/               Home, Privacy, Terms, Support, NotFound
src/site.ts              single source for links, emails, effective dates
public/                  favicon, og-image, robots, sitemap, CNAME, SPA fallbacks
```

Design tokens mirror the Compose design system in the Android app
(`Subyssos.Android` → `:core:ui` `theme/Color.kt`): dark "abyss" scheme by
default with a light alternative, one green accent, Inter, tabular numerals.
**The app's code stays the source of truth** — when the app theme changes,
update `theme.css` to match.

Service logos in `src/assets/logos/` come from the app's bundled branding
assets; they are trademarks of their respective owners, used for
identification only.
