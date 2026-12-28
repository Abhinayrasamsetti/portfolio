# Portfolio product showcase update

## Release content

- Atlas 4.1 locally verified: Core Orchestrator, 18 curated agent skill contracts, Model Gateway for AI model selection, MCP Hub, Issues filters and Incident Tickets (live ServiceNow unconfigured), Super Admin role, bounded approval and verified recovery.
- DiagramMint 4.6.2: public product link, free-form attachment anchors, movable independent arrows, searchable 209 emoji, nested menus, Mint AI Assist, isolated offline editor.
- New animated walkthroughs on both product cases, recruiter panel and local/optional Worker knowledge updated. Previous personal profile, resume, character animation and clock controls retained.
- Public Atlas lab and all illustrated scenarios are simulated; no live infrastructure/ticket calls. Offline DiagramMint has no AI config, separate storage, and a CSP restricting external access. Online Gemini is not exercised in portfolio tests.

## Test record

- Production Vite build passed.
- 394 Node tests passed, including deterministic portfolio routing and Worker mocked tests.
- 9 browser test groups passed in Chromium, including animation pause/seek, manual canvas, simulated AI clarification, flow/export, free-form arrows, Atlas issue investigation and simulated recovery and governance, reduced-motion mobile flow and portable embedded editor loading.
- Mobile HTML stays below 5 MiB.
- No real Gemini request, no production cloud or ServiceNow integration claimed.
- Local Atlas 4.1 quality gate passed: 24 live HTTP/auth checks, local Qwen general-chat response, observed HTTP 503 → detected issue → investigation → scoped passkey-approved recovery → HTTP 200 and 2/2 replicas, replay rejected. Owner personal authenticator login remains an individual check. Public demo 4.1 is simulated.
