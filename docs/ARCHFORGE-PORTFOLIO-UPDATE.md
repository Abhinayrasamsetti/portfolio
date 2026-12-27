# Portfolio update / Architecture Builder v4.5
## Implemented
- Live professional tenure, calendar-based from 27 September 2023 09:00 IST, calculated against the current device time. India and Tokyo clocks use Asia/Kolkata and Asia/Tokyo and include their independently correct dates.
- Independent product case, the owner's selected working name ArchForge, actual v4.5 screenshots, feature and advantage cards, accurately scoped test evidence and an original four-stage animated request-flow promo. Use play/pause, restart, or choose a scene. Motion is explanatory, not actual telemetry.
- Portfolio demo includes genuine v4.5 browser editor code with dedicated storage namespace, no configured AI Worker, no live bridge and no private vendor pack. Main GitHub Pages site remains separate. Standalone mobile HTML also opens the embedded offline editor; platform-specific file permission behavior may still vary.
- Ask Abhinay local guide and optional Worker knowledge have the project facts, privacy restrictions remain. The existing optional portfolio Worker is not redeployed; local guide works without Gemini.
- Both independent projects' repository links, Atlas simulator, and Architecture Builder Pages link retained. Live architecture root directly returned HTTP 200 and title Architecture Diagram Builder on 27 Dec; /architecture-diagram-builder/ and /architecture-diagram-builder/site/ returned 404. Current remote site is not the local v4.5 build. The conventional /enterprise-devops-platform/ Pages URL returned 404; the exact live Atlas URL was not provided, so Atlas links to its repo and simulator, not a fabricated deployment.
- The working name ArchForge is already used by another architecture tool (https://docs.archforge.app/v1). This bundle is a review draft; verify brand rights and distinguish before public release. No claim of affiliation.

## Validation
- Vite production build passed.
- Existing Node portfolio test suite: 383 tests passed, including new clock calendar, Tokyo rollover and product assistant checks. Optional portfolio Worker: 10 mock tests passed, no live request.
- Headless Chromium desktop and Android-size touch viewport: real clock tick, case and screenshot, promo step/pause, palette and Atlas case, working v4.5 editor, isolated storage, offline draft and SVG export; portable HTML file and embedded editor opened successfully. The physical Android phone must still be tested by the owner. Existing V4.5 product qualification is separate (212 observed check rows, including mocks). Actual live Gemini, remote v4.5 deployment, real Windows file permissions, Firefox remain pending as in the v4.5 QA report.
- No credentials used, no GitHub push, no laptop access, no public deployment.

## Rebuild
From the source portfolio directory: npm ci, npm run build; then python tools/build-embedded-architecture.py and python tools/build-mobile-preview.py (builds the portable HTML into the current folder).
