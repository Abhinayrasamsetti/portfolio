# Portfolio end-to-end verification

This checklist covers the **actual production-built portfolio**, not a separate HTML prototype. All incident and dependency examples are explicitly simulated. Default verification never deploys, pushes GitHub, calls actual Gemini, accesses infrastructure, changes a developer's API credentials, or installs anything into the portfolio's package manifest. The two QA builds live in a temporary directory and are deleted at the end; the normal production `dist` directory is unchanged.

## Run on Windows (PowerShell)

From the extracted portfolio root (where `package.json` is located):

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\tools\Verify-Portfolio.ps1 -ReportPath .\Portfolio-Verification-Results.json
```

If Chrome or Edge is already installed, specify its **executable**, not its profile, to avoid downloading Chromium:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\tools\Verify-Portfolio.ps1 -BrowserExecutable "C:\Program Files\Google\Chrome\Application\chrome.exe" -ReportPath .\Portfolio-Verification-Results.json
```

If using different paths, substitute your local browser executable. The test launches a fresh temporary browser context, not your logged-in profile. Node.js 22+ is required; on first execution project dependencies or the isolated pinned Playwright test runner (and Chromium if no browser supplied) may require a network download. No payment or AI key is needed. The Playwright tool installation is isolated in the system temporary directory and does not modify `package.json` or `package-lock.json`. Subsequent runs can reuse that tool. The report is written only if requested; do not commit a test report with private machine paths if you choose a private location. A nonzero exit code indicates a verification failure.

For verification without browser tooling (not a full E2E pass):

```powershell
.\tools\Verify-Portfolio.ps1 -SkipBrowser
```

For Linux/macOS or an existing Playwright installation:

```sh
node tests/portfolio-e2e.mjs --playwright-module /path/to/node_modules/playwright/index.js --browser-executable /path/to/chromium --report /tmp/portfolio-verification.json
```

If Playwright's bundled Chromium is already installed, omit `--browser-executable`. If Playwright can be resolved from the current Node environment, omit `--playwright-module` too.

## Automated verification checklist

| ID | Test | Expected outcome |
|---|---|---|
| A01 | Node regression files | Existing assistant facts, architecture phrasing, private/unknown routing, Gemini client payload, Worker validation/limits, timeout and diagnostics pass. |
| A02 | Isolated local production build | Static assets under `/portfolio/`; no configured mock proxy, no API key in JS bundle. |
| A03 | Isolated mock-proxy production build | Same build with synthetic HTTPS `.invalid/ask` URL; only public URL configured. |
| B01 | Desktop 1440px, mobile 390px, narrow 320px | Layout has no horizontal overflow; every current deep section exists once, correct university facts. |
| B02 | Dark/light theme, reload | New theme is applied and retained. |
| B03 | Global motion and OS reduced motion | Pause/resume updates global state; OS reduced-motion preference prevents animation. |
| B04 | Mobile menu and direct anchors | Menu opens and closes with Escape; Education and Playground direct anchors are valid. |
| B05 | Recruiter view | Recruiter URL state survives reload, correct education, public profile print action, return to full portfolio. |
| B06 | Command palette | Keyboard + toolbar opening, empty results, deep architecture playground navigation, selecting BlueVerse case, Escape. |
| B07 | Project cases | Five tabs, keyboard selection, each contains four case details; Atlas Guide/sign-in images switch and load. |
| B08 | Career dashboard | Timeline role drill-down, reported metrics, certification and recognition panels. |
| B09 | Atlas lab | All three scenarios (failed deployment, latency, crash loop), five observed signals, three correlated and two separate, evidence review, gated approval, healthy closed versus unhealthy open. |
| B10 | Incident motion and reset | Signal map advances, moving packets only while motion is enabled; reset returns to initial phase. |
| B11 | Architecture explorer | Navigate all nine components on desktop, selected traces, inspect data flow and scope/limits. Representative selections repeat on smaller screens; draw animation off when motion paused. |
| B12 | Architecture playground | All 16 Boolean dependency combinations on desktop; six representative combinations on each smaller screen; five capability outcomes and end-to-end status match the dependency formula; reset restores baseline. |
| B13 | Browser-local chat | Education, architecture wording, unknown/private refusal, local mode default, Gemini unavailable without URL, history and no outbound provider traffic. |
| B14 | Character feedback | Reading on typed input, response/unsure states for known and unsupported answers; no oscillation when motion paused; mocked Gemini also checks thinking and searching states. |
| B15 | Unified terminal | Help, education, input recall, harmless rejection of unknown OS command, shared workspace state across Chat/Terminal, deep-link navigation, reopen and clear. No actual shell or file/network access. |
| B16 | Browser integrity | No JavaScript runtime errors, failing local asset requests, horizontal overflow, or unexpected external HTTP requests. |
| C01 | Mock Gemini opt-in | Local mode by default even when mock URL set; opt-in disclosure; generated answer explicitly labeled; only question and permitted topic forwarded, no key/chat transcript. |
| C02 | Mock Gemini response states | Visible thinking/searching during a simulated request and answering on successful mock response. |
| C03 | Mock Gemini recovery paths | Rate-limit (429), invalid response, connectivity failure and cancellation render a local curated fallback, with unsure state; no retries. |
| C04 | Mock Gemini responsive behavior | Success/fallback suite on desktop and mobile; browser local by default on reload. No real provider traffic. |
| D01 | Optional actual Gemini health (**explicit only**) | One POST of a generic public question to owner's specified HTTPS `/ask`. Valid Gemini response and exact CORS; 429/unavailable reported as failure, not a claim of successful free-tier inference. |

## Optional real API health check

Only when you have separately deployed and configured the secure Gemini Worker described in `gemini-proxy/README.md` and intentionally want to spend **one** authorized free-tier quota request:

```powershell
.\tools\Verify-Portfolio.ps1 -LiveGeminiEndpoint "https://YOUR-WORKER.YOUR-SUBDOMAIN.workers.dev/ask"
```

This makes one public question request, with no API key provided to the verification tool, no automatic retries and no chat history. If your deployment uses a different exact HTTPS portfolio origin, add `-LiveGeminiOrigin "https://your-site.example"`. Keep the Gemini project and Worker on their free plans; quotas and model availability can change. A real live health check is never part of the default suite, and cannot prove all Gemini answers will be accurate.

## Result interpretation and manual final checks

- `PASS` means the specified deterministic assertions passed.
- `FAIL` includes the first failed assertion for that test group; fix and rerun.
- `SKIP` means that operation was deliberately not attempted (for example an actual hosted Gemini request, which is optional).
- Browser testing uses non-production test builds, ephemeral contexts, a local HTTP server and a mock proxy. An actual deployment remains a separate action.
- Review the latest mobile and desktop deployed layout after publishing, open the repository/contact links only if you intend to, and confirm GitHub Pages uses its configured base path. This automation does not fetch third-party public profiles, send email, log in as the visitor, use actual infrastructure, or push the repository.


## Smart Chat update

Use one composer. Check the AI assistance switch starts off; toggling it on must never send a request by itself. Simple known and restricted questions must remain local even with consent. Compare Atlas/IRUN, mixed RAG/ServiceNow, unknown skills and exact acting-film details should be eligible for assistance only when opted in. Off/disabled, quota, invalid response, timeout/error or cancellation must leave a useful local fallback. Check shared switch in inline/floating chat, six character poses, typing, genuine pending/searching states, ticker, chat history and safe Terminal. Verify the visible composer at 1280/390/320 widths and motion preferences.

Run the standard Windows verifier for all features. To run a focused browser suite, from the project root invoke the Node browser verifier with --smart-chat-only, the existing --playwright-module and --browser-executable paths. The default verifier still includes all previous portfolio checks. All mock scenarios intercept network and make no actual model calls. Behavior tests do not prove semantic correctness of every possible real model answer; authorized live checks are limited and never retried.


## Browser voice / motion and expanded intent matrix

The local-first test matrix covers all 27 documented technology groups and base personal/professional topics, direct and abbreviated phrasing, typos, multiple consent states, explicit AI preferences, mixed and detail-specific requests, unknown plausible questions, generic unrelated and private/credential safeguards. The independently generated SMART-CHAT-QA-MATRIX.md contains additional adversarial and cross-panel test cases. The exact movie-credit sentence is asserted byte-identical.

The full browser verifier includes a fresh document with a mocked SpeechRecognition class before any microphone control click. It validates interim and final recognition, deduplication, editable appended transcript, 400-character cap, no auto-submit, stop/cancel, modal/terminal cleanup, permission denial and disabled browser support. It checks composer geometry, listening/typing state indicators, actual new-message entrance and no replay of historical messages, including reduced motion. Tests deliberately use no physical microphone/audio capture and intercept any AI requests; a real mic requires user permission on a supported browser.
