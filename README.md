# Abhinay Rasamsetti — Portfolio

A responsive React + Vite portfolio showcasing implementation architecture, Agentic AIOps, infrastructure automation and platform engineering. Features an original animated orbital engineering constellation with interactive nodes, a motion pause control, selectable professional facts, persistent light/dark themes, self-hosted open-source fonts, responsive navigation and expandable professional experience.

## Interactive experiences

- **Atlas project and lab:** public 6.3 candidate simulation and historical 4.1 local evidence. The newer 6.4 candidate remains security-held. Incident, dependency and data-flow tools are mounted only while Atlas is selected; they reset when another project is selected. The walkthrough never reads live infrastructure or sends commands.
- **AgentHiveQ and ModelFluxQ:** independent local-first AI agent studio (2.3.1) and inference control plane (2.2.0), with responsive fictional product workflows and verified public ProductLab demo links. No real execution, credentials or paid inference in the demos.
- **DiagramMint:** verified 4.7.1 public Master Workspace, editable templates and animations, local AutoSave, version checkpoints and configurable reminders. Historical 4.6.2 embedded editor remains separate.
- **Architecture explorer and playground:** explore system layers and interactively assemble a conceptual architecture in a browser-only simulation. Neither discovers a live cluster or provisions infrastructure.
- **Career dashboard:** explore professional responsibilities and portfolio highlights. The professional figures are retained from the existing portfolio, not live measurements or Atlas production outcomes.
- **Command palette:** open with the header search control or Ctrl/Command+K, then search portfolio sections and navigation actions. It does not run operating-system commands.
- **Ask Abhinay workspace:** switch between Chat and Terminal within the same workspace. Chat includes a floating guide with shared browser-session history. Terminal is a bounded simulated portfolio CLI, not a real shell: it never executes arbitrary code or Kubernetes commands and does not connect to any system. Chat uses one local-first Smart Ask composer. Direct known questions use curated facts without a provider call; deeper, mixed or uncertain public-profile questions use Gemini only after optional AI-assistance consent in the same chat. A compact switch replaces separate answer mode buttons. The portable default source has no endpoint or API key configured. See [the secure setup guide](gemini-proxy/README.md).
- **Recruiter view:** a compact profile at `?view=recruiter`, with a print/save-to-PDF action in the public-safe build and optional downloadable resume only in a deliberately authorized private preview.
- **Themes and accessibility:** choose light or dark from the header; brightness preference is stored locally. The footer Switch theme selector offers an optional monochrome palette for the current open page only; Original always loads on a fresh open/reload/restored document. Pause motion globally using the hero control. It controls animated constellation signals, in-view reveals, visual count-ups, pointer parallax and site CSS motion; the system reduced-motion preference takes priority. Touch devices do not tilt, and the underlying career metric values remain exact and accessible. Keyboard-accessible navigation, native buttons/details, focus indicators, responsive layouts and explicit demo labels are supported.

## Preview locally (Windows PowerShell)

Use Node.js 22.12+ or a compatible newer release.

```powershell
npm ci
npm run dev
```

Open the URL printed by Vite, usually http://localhost:5173/portfolio/.

### Production preview

```powershell
npm run build
npm run preview
```

Open the URL printed by Vite, usually http://localhost:4173/portfolio/.

## Update your existing GitHub repository

This is a source update for the existing `portfolio` repository. The current GitHub Pages website is not changed until you publish.

1. Make sure your existing repository has no uncommitted work: `git status`.
2. Save a backup or create a branch before copying this source over the existing files. Do not replace the existing repository's `.git` directory.
3. Copy `src/`, `public/`, `index.html`, `package.json`, `package-lock.json`, `vite.config.js`, and this README into the existing checkout.
4. Preview and review. When satisfied:

```powershell
npm ci
npm run build
git add src public index.html package.json package-lock.json vite.config.js README.md
git commit -m "Redesign portfolio and showcase Atlas 3.0"
git push origin main
npm run deploy
```

The existing `gh-pages` script publishes the production build. Keep GitHub Pages set to deploy from the `gh-pages` branch root. The Vite base remains `/portfolio/` for the existing URL.

Production URL: https://abhinayrasamsetti.github.io/portfolio/

## Optional resume download (private preview only)

The default public-source build does **not** include the full resume PDF and does not generate a direct download link to it. The recruiter view instead offers **Save profile as PDF** and an email contact link.

For an access-controlled, owner-approved private preview, build with the optional relative resume URL and add the authorized PDF to that private build **after** Vite has compiled. This avoids placing the personal resume in `public/`, source control or the default production bundle.

```powershell
$env:VITE_PORTFOLIO_RESUME_URL = "private-resume/Abhinay_Rasamsetti_Resume.pdf"
npm run build
New-Item -ItemType Directory -Force dist/private-resume
Copy-Item "C:\path\to\approved-resume.pdf" dist/private-resume/Abhinay_Rasamsetti_Resume.pdf
Remove-Item Env:VITE_PORTFOLIO_RESUME_URL
npm run preview
```

The link is not an authentication boundary. The PDF is protected only by the privacy/access control of the host. Do **not** run `npm run deploy`, upload this private build to a public repository or publish its contents until the owner explicitly approves public resume sharing. For the ordinary public build, run `npm run build` again without the environment variable and verify there is no private-resume folder in `dist/` before deploying.

## Content map

| File | Purpose |
| --- | --- |
| `src/components/Hero.jsx` | Intro, career impact, original orbital constellation and motion controls |
| `src/components/Projects.jsx` | Atlas case study, screenshot gallery, public professional platform overview links |
| `src/components/Experience.jsx` | Work history and detailed responsibilities |
| `src/components/Skills.jsx` | Expertise categories and individual skills |
| `src/components/Certifications.jsx` | Credentials and accomplishments |
| `src/components/About.jsx` | Delivery approach and architecture |
| `src/components/Education.jsx` | Education |
| `src/components/Footer.jsx` | Contact details |
| `src/components/AtlasLab.jsx` | Local interactive incident simulation |
| `src/components/ArchitectureExplorer.jsx` | Educational system architecture explorer |
| `src/components/CareerDashboard.jsx` | Career dashboard |
| `src/components/PortfolioAssistant.jsx` | Ask Abhinay Chat / Terminal workspace and floating chat |
| `src/components/PortfolioTerminal.jsx` | Bounded terminal embedded within the Ask Abhinay workspace |
| `src/components/CommandPalette.jsx` | Global keyboard-enabled section navigation and workspace modes |
| `src/usePortfolioMotion.js`, `src/portfolio-motion.css` | Accessible scroll reveals, count-ups and pointer interactions |
| `gemini-proxy/` | Optional separate server-side Gemini Worker, mocked tests and setup guide (not static assets) |
| `src/components/Recruiter.jsx` | Recruiter mode, contact and optional authorized resume link |
| `src/index.css`, `src/recruiter.css` | Typography, theme, spacing, responsive layout and print styles |
| `public/projects/` | Atlas demonstration screenshots (sample data, not live telemetry) |
| `public/fonts/` | Self-hosted Space Grotesk and Geist; SIL OFL licenses included |

Professional claims are preserved from the existing public portfolio. Atlas is presented as a separate independent local project, with local validation evidence only. External integrations are read-only probes; no cloud deployment, production performance or enterprise customer outcomes are claimed for Atlas.

No analytics, remote fonts, paid services or external runtime scripts are used.

## Verification

Build with `npm ci` and `npm run build`. Check the site under the existing `/portfolio/` base. For a manual acceptance pass, test desktop, tablet and mobile widths; switch theme and reload; open/close the mobile menu using keyboard; open recruiter mode and use the PDF print action; inspect each simulation and the Ask Abhinay Chat / Terminal switch; check browser errors and missing assets. Confirm that screenshots and educational simulations are not presented as production evidence.

## Optional Gemini connection

The portable source uses offline answers by default. The owner’s existing configured Worker was updated and verified against the local portfolio, but its credentials and actual Wrangler configuration are intentionally not included in this portable source. Follow [gemini-proxy/README.md](gemini-proxy/README.md) to create your own restricted API key, confirm an available free-tier model, set the key as a server-side secret, and configure only the Worker endpoint in the portfolio build. Never put an API key into browser code or Git. The setup includes rate limiting, bounded requests, public-only context, clear opt-in and local fallback. Run `node --test gemini-proxy/worker.test.mjs` to verify the proxy offline.

## Character workspace and knowledge grounding

Chat speaks in my approved first-person digital portfolio voice, not the real person live. Optional browser microphone recognition writes an editable draft; the visitor still presses Ask, and any AI routing follows the same consent. Chat includes a rotating "Did you know?" fact strip with manual Next and Pause/Resume. It respects global/reduced motion and does not use the model or network. See [character workspace](docs/CHARACTER_WORKSPACE.md) and [knowledge verification](docs/KNOWLEDGE_VERIFICATION.md).

To run locally, use npm ci then npm run dev in this source root. The portfolio is available at http://localhost:5173/portfolio/. Offline curated answers require no API key. A switch labelled Enable AI assistance is off by default and shared between inline and floating chat; simple verified and restricted questions stay local even if it is enabled. A clear in-scope request such as "provide AI response" may override local-first for that question only with consent; it cannot bypass privacy, unrelated requests, or the exact known movie-credit exception. To use the existing verified public Gemini endpoint for localhost and the established GitHub Pages origin, configure ONLY its public URL before starting Vite:

    $env:VITE_PORTFOLIO_GEMINI_PROXY_URL = "https://abhinay-portfolio-gemini.rasamsettiabhinay125.workers.dev/ask"
    npm run dev

This URL is not an API key. The server's free-tier limits and exact allowed origins still apply. For a production build, run npm run build in the same terminal. Never put the Gemini API key into any VITE_ variable or source code. To configure a separate Worker, use gemini-proxy/README.md and wrangler.toml.example; no actual configuration or credentials are bundled. Preserve the secure redirect compatibility flag.

Run Windows full offline and mocked browser verification using powershell -ExecutionPolicy Bypass -File .\tools\Verify-Portfolio.ps1. No live provider calls or deployments are performed by default.

## Architecture Builder v4.5 portfolio update
The live experience counter uses an IST calendar start of 27 September 2023, 09:00. India and Tokyo clocks use named IANA time zones. The independent Architecture Builder case includes the actual v4.5 screenshots, an original animated illustrative walkthrough, features, advantages and accurately scoped evidence. The working project name ArchForge is not trademark-cleared; an existing architecture product uses the same name, so choose a distinct final brand before public publication. The public preview bundled at public/archforge-preview is configured with blank AI settings, independent browser storage keys and no live infrastructure bridge. The main project Pages button retains the user's original https://abhinayrasamsetti.github.io/coffee-break-catalyst/ URL (verified HTTP 200 and Architecture Diagram Builder title; it is the previous published release). Atlas stays linked to the existing repository and local simulator until a verified live Pages URL is provided. The portable portfolio HTML embeds visual assets, the animated promo and a self-contained local Architecture Builder editor opened from a user-clicked Blob link. Browser file permissions may be more restrictive in portable mode; the normal hosted demo remains recommended for real file saving. No deployment or Cloudflare updates were performed.

## Guided product tours (review update)
The project image collages have been replaced by authored, browser-native animated guides for Atlas and ArchForge. See docs/GUIDED-PRODUCT-TOURS.md for scenarios, controls and evidence boundaries. Rebuild the production site and portable HTML with the same commands in the previous update. No separate Codex task, GitHub push, cloud deployment, live Gemini call or access to the owner's laptop was performed.


## Current public portfolio release
DiagramMint v4.5.4 is live at https://diagrammint.pages.dev/ (Cloudflare Pages, private source). The portfolio includes the renamed project, updated guided use-case animation, latest isolated offline editor, recruiter case study and grounded local/optional AI facts. Actual live Gemini generation was confirmed; 68 latest target checks include simulated speech and browser regressions. The Atlas case remains a local lab. The earlier ArchForge name and prior release references above are historical; the live link and latest isolated editor are current. Official cloud icon packs are not redistributed as libraries.

Atlas public interactive demo: https://abhinayrasamsetti.github.io/Atlas-demo/ (synthetic data only; full source private; no publicly hosted live backend claimed).

## Historical update: Atlas 4.1 and DiagramMint 4.6.2
The public Atlas demo illustrates local-first agentic operations; the private runtime and ServiceNow integration remain separate. DiagramMint v4.6.2 is live, and the portfolio offline editor is isolated from Gemini and uses separate browser storage. Animated examples are explicitly simulated.

## Current Selected Work update

- [Atlas](https://abhinayrasamsetti.github.io/ProductLab/atlas-demo/): browser-only 6.3 candidate simulation, clearly distinguished from historical local 4.1 validation and newer security-held 6.4 candidate. The Atlas-only browser lab includes independent dependent-alert health checks and illustrative security evidence. External vendor integrations are not claimed operational.
- [AgentHiveQ](https://abhinayrasamsetti.github.io/ProductLab/agenthiveq-demo/): governed agent workflows, typed conditional routing, reviewed SKILL.md and version pinning; 2.3.1 verified local release; current public demo v2.3.2 is simulated.
- [ModelFluxQ](https://abhinayrasamsetti.github.io/ProductLab/modelfluxq-demo/): governed model selection, consented local synthetic evaluations and scoped usage limits; 2.2.0 verified local release; current public demo v2.2.1 is simulated.
- [DiagramMint](https://diagrammint.pages.dev/): verified public 4.7.1 Master Workspace with 57 native editable items, 22 connectors/strokes and 9 animation stages. Linked-file AutoSave requires browser permission. The embedded offline editor remains v4.6.2.

Recorded Atlas and DiagramMint walkthroughs are silent public-page recordings, user-initiated and lazily loaded. The Atlas video is a sample simulation rather than a production screen recording. The standalone portable preview links to the hosted walkthroughs rather than embedding large media. The original Atlas-demo URL remains available. Current product-specific facts use the curated local guide; optional approved external AI behavior for other questions is unchanged.
