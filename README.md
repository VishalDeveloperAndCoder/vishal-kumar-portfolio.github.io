# Vishal Kumar — Full Stack Software Developer Portfolio

A custom, recruiter-focused, responsive portfolio built with HTML5, CSS3 and vanilla ECMAScript. No runtime frameworks, package manager, build system, database, third-party scripts, paid services, or API keys are required.

## 1. Run locally

1. Extract the ZIP.
2. Open the `vishal-kumar-portfolio` folder in VS Code.
3. Double-click `index.html` or right-click it and choose Open with your preferred browser.
4. For realistic hosting tests, use the VS Code Live Server extension (optional), or if Python is already installed, run `python -m http.server 8000` from the project folder and open http://localhost:8000/. On Windows, `py -m http.server 8000` is another option.

The site works without a server for normal browsing. Local file URLs can restrict clipboard and PDF existence checks; use HTTP for reliable verification of those features.

## 2. Personalize before publishing

| Item | File / action |
| --- | --- |
| Professional email | Edit `email` in `js/config.js`. Use an email you want displayed publicly. |
| LinkedIn and GitHub | Paste your actual full public profile URLs into `linkedin` and `github`. |
| Profile photograph | Place your own professional, appropriately cropped JPEG or WebP in `assets/images/`; set `photo` to its relative path. Suggested size 640 × 560 or 800 × 700, ideally under 150 KB. |
| Resume | Put the genuine PDF at `assets/resume/Vishal-Kumar-Resume.pdf`; set `resumeAvailable: true`. |
| Public project links | Under `projects` in `js/config.js`, use real public repository and demo URLs only. Leave confidential links blank. |
| Site address | Set `siteUrl` to your actual published absolute homepage URL, ending in a slash. Follow SEO steps below. |
| Professional content | Update the relevant semantic sections of `index.html` whenever experience, skills or projects change. |
| Brand colors | Edit variables in `css/variables.css`. |

The monogram is a deliberate placeholder, not a generated photo pretending to be you. Missing contact information, social links and resume are handled with honest notices. On HTTP hosting, a configured PDF is checked before downloading; when opened directly via file://, the browser handles a configured local file and cannot reliably check whether it exists. Leave resumeAvailable false until the PDF exists.

### Contact form

The form validates fields and opens a prefilled draft in the visitor's local email client. It does not submit or store messages, and it never claims they were sent. Visitors must send the draft themselves. The email and copy button are enabled by configuring the email address.

If you need direct browser-based delivery, choose a reputable form service, create an endpoint in your own account, add its form action and method, replace the mailto submit handler with a documented integration, and test success/error responses. Review privacy and spam controls and the provider's current plan terms first.

### Add new projects

1. Duplicate a project card in the Projects section of `index.html`.
2. Set a unique case study ID, category, accurate title, description, tags and verified contributions.
3. Retain the native `details` and `summary` pattern, which works even without JavaScript.
4. Add the matching link group to `config.projects`; adjust filter counts as needed.
5. Add an original, non-confidential product diagram or screenshot with explanatory alt text if appropriate. Do not include internal work artifacts or customer information.

## 3. Deployment — choose one free static hosting option

Hosting has not been performed. These instructions use the platforms' static deployment workflows; provider terms and free-tier availability may change.

### GitHub Pages (recommended)

1. Sign in to your personal GitHub account and select **New repository**. Name it `vishal-kumar-portfolio` and choose Public if you are comfortable publishing the source code and professional information.
2. Open the repository, choose **Add file → Upload files**, then drag the contents of the extracted project folder (not the outer folder) into the upload area. Commit to the default branch. Ensure `index.html` is at the repository root, alongside `css`, `js`, and `assets`.
3. Open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. After deployment completes, open the URL shown in Pages settings. A project site typically uses `https://YOUR-USERNAME.github.io/vishal-kumar-portfolio/`.
6. Set the real URL in the SEO settings below, commit the changes and verify the updated site.

Official: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site and https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

### Cloudflare Pages

1. Sign in to Cloudflare and open Workers & Pages.
2. Create a Pages project using Direct Upload; enter a project name.
3. Drag and drop the extracted static project folder (with index.html at its root).
4. Deploy and open the assigned `pages.dev` URL.
5. Update the SEO URLs with your actual public site address and deploy the revised files.

Official: https://developers.cloudflare.com/pages/get-started/direct-upload/

### Netlify

1. Sign in to Netlify and create a new static project using manual upload.
2. Drag and drop the extracted project folder to the manual deploy area (or import the GitHub repository).
3. If importing Git, set the publish directory to the repository root and leave build command empty.
4. Open the generated site URL, configure your real site URL, and redeploy.

Official: https://docs.netlify.com/

### Vercel

1. Push the project files to your GitHub repository as described above.
2. Sign in to Vercel and import that repository as a new project.
3. Select the Other framework preset, leave the build command empty, and use the repository root as the output directory if prompted.
4. Deploy and open the provided URL; update SEO settings and push changes.

Official: https://vercel.com/docs

### Optional custom domain

Purchase or use a domain you own (domain registration may cost money). In your selected host's domain settings, add the domain and follow the exact DNS records shown by that provider. Enable/verify HTTPS, choose the primary domain, update the canonical URL, social preview URL and sitemap, then test redirects and all assets. Do not change unrelated existing DNS records.

## 4. SEO launch checklist

In `index.html`, place these entries in the head after replacing YOUR-ACTUAL-URL with the deployed URL ending with a slash:
```html
<link rel="canonical" href="https://YOUR-ACTUAL-URL/">
<meta property="og:url" content="https://YOUR-ACTUAL-URL/">
```
Replace the existing og:image content value with the full URL to `assets/images/social-preview.png` (1200 × 630). Keep the correct repository path for GitHub project pages. Set the same actual site URL in config.js.

In `sitemap.xml`, replace the comment with a `<url><loc>https://YOUR-ACTUAL-URL/</loc></url>` entry; XML-escape any required characters. Replace the comment in robots.txt with an absolute Sitemap directive to that sitemap. The pre-launch sitemap deliberately has no invented production address. For project-subpath hosting, robots.txt at a repository subpath does not control the host root; sitemap submission and your deployment provider's settings are preferred.

Add verified personal website and profile URLs to the Person JSON-LD if desired. Verify the social card and crawlability with the actual URL after deployment. Do not set a fake canonical or claim a search ranking.

## 5. Validation checklist

Run these checks in a real browser before sharing the URL.

- [ ] Open index.html directly and over local HTTP. Verify no console errors or missing CSS, JS and images.
- [ ] Test widths 320, 375, 768, 1024, 1440 and 1920 px in DevTools. Inspect every section, including expanded cards. No horizontal scroll or overlapping content.
- [ ] Test dark/light theme, refresh persistence, system reduced-motion preferences and keyboard visible focus.
- [ ] Test all navigation links, active-section indicator, mobile menu, Escape close, scroll progress and back to top.
- [ ] Filter Enterprise and Personal SaaS and restore All. Expand both case studies and workflow steps.
- [ ] Open resume and close the dialog with Escape; check focus goes back to the opener. Add a real PDF and test download and missing-path behavior on HTTP.
- [ ] Test blank and invalid-email form validation, whitespace-only name/subject/message, valid email draft, and copy-email functionality after adding contact details.
- [ ] Test unconfigured social links and then verified real links; ensure they open the correct profiles.
- [ ] Verify photo fallback by temporarily using a wrong image path; restore a valid path.
- [ ] Disable JavaScript and confirm professional content, navigation, and native expandable details remain readable.
- [ ] Screen-reader/keyboard test: heading hierarchy, form labels, accessible dialog, focus order, and contrast in both themes.
- [ ] Test current Chrome, Edge, Firefox and Safari and physical mobile devices.
- [ ] Run Lighthouse in Chrome DevTools on a deployed HTTPS URL: Performance, Accessibility, Best Practices and SEO. Aim for 95+ where achievable; fix actual findings. Do not report a score without testing.
- [ ] Verify canonical URL, social sharing, sitemap, robots.txt, 404 and subpath-relative assets on the chosen host.

### Current validation status

JavaScript syntax, XML parsing, asset paths, internal anchors, unique IDs and ZIP integrity were checked during preparation. Full browser rendering and automated viewport/interaction tests could not run in the development environment because the Chromium executable was unavailable and the remote browser could not reach the local server. Lighthouse and cross-browser/device scores remain unmeasured. The checklist above is therefore a launch requirement, not a claim that all tests passed.

## 6. Recruiter-focused improvements

- Replace the monogram with a high-quality genuine profile photograph.
- Add a polished one- or two-page PDF resume and real LinkedIn/GitHub URLs.
- Update LogiCore OS as more modules are completed; distinguish work in progress from released functionality.
- Publish a small permission-management or multi-tenant example repository using your own non-confidential code and test data.
- Add accurate, approved quantitative outcomes only when you have evidence. Do not invent percentages, client counts or testimonials.
- Include an architecture image from your own personal project, and a brief case study illustrating tradeoffs, tests and lessons learned.
- Keep the portfolio consistent with the information on your resume and LinkedIn profile.

## 7. Source layout

- index.html — all professional content, semantic sections, native case-study and workflow disclosures, SEO.
- 404.html, robots.txt, sitemap.xml — hosting and discovery files.
- css/variables.css — theme tokens.
- css/styles.css — core layout and components.
- css/animations.css — motion and reduced-motion support.
- css/responsive.css — responsive navigation and layout.
- js/config.js — editable public details and assets.
- js/main.js — dependency-free interactions.
- assets/images/ — SVG monogram and PNG social preview.
- assets/icons/ — favicon; interface icons are inline SVG symbols in index.html.
- assets/resume/ — instructions for adding your actual PDF.

Optional development-only browser smoke test: start a local web server on port 8000, install Python Playwright and its Chromium browser (`pip install playwright`, `python -m playwright install chromium`), then run `python tests/browser-check.py` from the project root. This is not a website dependency; the static site never uses Python or Playwright. Run against the unchanged placeholder configuration before personalizing, or adjust assertions for your real contact details.
