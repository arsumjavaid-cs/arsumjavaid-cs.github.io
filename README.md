# Arsum Javaid — AI/ML Portfolio

Static portfolio built with **Astro + Tailwind CSS**, edited through a free **owner dashboard** at `/admin`, and hosted free on **GitHub Pages**. No server, no database, no monthly cost.

Live URL (after first deploy): **https://arsumjavaid-cs.github.io**

---

## 1. First-time setup (once)

1. **Create the GitHub repo.** On GitHub, create a new **empty, public** repository named exactly
   `arsumjavaid-cs.github.io`. That name gives the clean URL above. Don't add a README or licence there.
2. **Push this folder:**
   ```powershell
   git remote add origin https://github.com/arsumjavaid-cs/arsumjavaid-cs.github.io.git
   git push -u origin main
   ```
3. **Turn on Pages.** In the repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. Open the **Actions** tab and wait for the **Deploy** workflow to go green (about 2–3 minutes). Your site is live.

## 2. Editing content with the owner dashboard

Go to **https://arsumjavaid-cs.github.io/admin/** and choose **Sign In Using Access Token**.

**Create the token (once):**
1. On GitHub, go to **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Under **Repository access**, select **Only select repositories** and pick `arsumjavaid-cs.github.io`.
3. Under **Permissions → Repository permissions**, set **Contents: Read and write**.
4. Copy the token and paste it into the dashboard. It stays in your browser only. Never commit it or share it.

**What you can edit:**

| Section | What it controls |
|---|---|
| **Projects** | Title, summary, status, cover and gallery images, links (live, GitHub, Hugging Face…), Hugging Face demo, metrics and charts, the full case study |
| **Blog** | Posts with images and code blocks. Your Medium posts are listed automatically. |
| **Certificates** | Title, issuer, date, verification link, image |
| **Profile & Résumé** | Headline, availability badge, about text, social links, skills, **résumé PDF upload** |

Every **Save** commits to GitHub, and the site redeploys automatically in about 2 minutes.

- **Draft** hides an item from the live site. Drafts still show when you run the site locally.
- The three sample projects, the sample post and the sample certificate are drafts. Replace or delete them.
- **Metrics:** add a *baseline* to a metric to draw a baseline-vs-result chart. Tick *Show on project card* for the one or two headline numbers.
- **Skills:** tick *Currently learning* for anything you're still building with. It shows with a dashed outline.

**Editing offline:** run `npm run dev`, open `http://localhost:4321/admin/index.html` in Chrome or Edge, and choose **Work with Local Repository**. Changes are written straight to this folder.

## 3. Running locally

Requires Node.js 22+.

```powershell
npm install
```

Start the dev server at http://localhost:4321 (drafts are visible here):

```powershell
npm run dev
```

Typecheck and build to `dist/`:

```powershell
npm run build
```

Run the Playwright tests (smoke, interactions, accessibility in both themes):

```powershell
npm test
```

## 4. Project structure

```
.github/workflows/   deploy.yml (push to main → test → deploy), ci.yml (pull-request checks)
public/admin/        owner dashboard (Sveltia CMS) + config.yml
public/resume/       uploaded résumé PDFs
src/content/         projects/*.mdx, blog/*.mdx, certificates/*.md, profile.json
src/content.config.ts  content schemas. Keep in sync with public/admin/config.yml.
src/components/      UI components (cards, charts, demo embed, theme toggle…)
src/styles/tokens.css  colour tokens for light and dark themes
tests/               Playwright specs
design-system/       design spec
scripts/make-og.mjs  regenerates the social preview image (npm run og)
```

## 5. Quality checks

Every push to `main` runs the following:
- type and schema checks
- Playwright tests on desktop and mobile
- an axe accessibility scan of every page in light and dark mode
- Lighthouse budgets: 95+ in every category, LCP under 1.8s, CLS under 0.1

A broken content file fails the build instead of breaking the live site.

## 6. Later: custom domain

Buy a domain, add a file `public/CNAME` containing it, set the DNS records GitHub shows under **Settings → Pages**, and change `site` in `astro.config.mjs`.
