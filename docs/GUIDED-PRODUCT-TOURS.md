# Guided product tours — portfolio review build
The static Atlas and architecture-builder screenshots have been replaced in Selected Work by two animated, illustrated editor/dashboard tours. The experience counter, India/Tokyo clocks, existing portfolio content, GitHub links and separate working Architecture Builder v4.5 editor remain.

## ArchForge
1. **Draw architecture** — a flying cursor opens the icon palette, selects and places customer, gateway, API and database components, then selects the connector tool and traces request links.
2. **AI-guided design** — the cursor opens the assistant, types an order-service example, requests an illustrative AI draft, reviews an asynchronous-event clarification, then demonstrates applying an editable page. Responses are mock illustrations, not a live Gemini call.
3. **Animate & present** — select a connector, choose a flow effect, watch moving colored pulses, then demonstrate the animated SVG/HTML export menu. The tour is not live network traffic.

## Atlas
1. **Detect & correlate** — sample HTTP error/replica signals are grouped into a reviewable incident.
2. **Assist & approve** — illustrative Atlas Assist evidence and bounded recommendation, then a simulated administrator/passkey approval.
3. **Verify & close** — sample healthy telemetry appears, recovery is verified and the incident closure/audit is shown. No real workloads or commands are touched.

## Interaction and delivery
The tours use lightweight authored SVG rather than screenshot collages, animate only while visible, and provide scene tabs, a timeline seek control, previous/next action, replay, play/pause and an expanded focus mode. Reduced-motion/global pause uses manual steps. The standalone portfolio HTML embeds visual assets and the separately sandboxed-by-storage-namespace v4.5 offline editor. The existing external Pages link is still the verified repository root showing the old deployed app; Atlas retains its repository and simulated lab because no verified Pages URL was supplied. ArchForge remains a working title with potential name collision; do not publish until name and release gates are reviewed.

## Tests
Vite build; actual Chromium desktop and narrow touch-sized browser controls: cursor movement and pause, manual construction, mock AI clarification/preview/apply, animation and export illustration; Atlas correlation, mock assistant/approval/verification/closure; portable file and real embedded editor; expand/close and reduced-motion/manual navigation. Physical Android testing remains the user's acceptance step. Existing architecture v4.5 qualification and pending live provider/OS permissions are unchanged.
