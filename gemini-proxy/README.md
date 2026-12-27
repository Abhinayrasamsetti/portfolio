# Optional Gemini portfolio chat

The static portfolio continues to work with the private, on-device fact guide at no cost. This separate Worker is a **template to enable Gemini**, not a deployed service, live credential, guarantee of free API availability, or infrastructure agent. No API key is required for the site itself. No paid service is necessary if your accounts and a compatible model have available free-tier capacity.

## Architecture and privacy

`GitHub Pages (React/Vite; optional Gemini opt-in) → POST /ask (Cloudflare Worker) → Gemini Developer API`

The Worker accepts JSON `{"question":"What is Atlas?","contextTopic":"atlas"}` and returns `{"answer":"…","mode":"gemini"}`. It uses a fixed Google REST endpoint and revision, a server-selected model, bounded output and only the curated **public** facts in `public-facts.mjs`. It does not send chat transcripts, private resume contents, internal operational evidence, live cluster information, attachments, or credentials. It requests stateless generation (`store: false`), but usage of Google's free tier may involve processing of submitted content to improve Google's products; this flag is not a data-use or training opt-out. Provide a clear user opt-in before sending questions. Never enter personal, employer, customer, or secret information into the AI-assisted chat. Model text can be mistaken; compare it with the portfolio's verified sections.

**Abuse boundary:** This public endpoint is anonymous. CORS is a browser origin policy, not authentication: a non-browser caller can spoof Origin. The Worker limits requests per IP and to a shared key; Cloudflare's counters are approximate and location-local, not an exact worldwide cap. Use provider free-tier project quotas as the hard usage cutoff, not these approximate controls. Keep the Google project on Free (no billing upgrade or paid fallback) and the Cloudflare account on Workers Free. If either provider requires billing or you exhaust quota, leave Gemini disabled or use the local guide. Confirm current quotas before enabling; no permanent free availability is promised. For higher assurance, do not publish a public Gemini endpoint without a genuine identity/abuse gate and strict shared quotas.

## Zero-budget setup (owner performs these steps)

1. Open [Google AI Studio](https://aistudio.google.com/apikey) and create or choose a restricted Gemini API key for a separate Free-tier project. Check [pricing](https://ai.google.dev/gemini-api/docs/pricing), the [model list](https://ai.google.dev/gemini-api/docs/models) and [active limits](https://aistudio.google.com/rate-limit?timeRange=last-28-days). Pick a Gemini **text** model available for free in your account that supports the Interactions API and stateless text generation. No model is selected by default. Do not enable billing; do not use a paid-only model or pay-as-you-go project. Do not paste your key into source, screenshots, chat or GitHub.
2. Create or access an account with [Cloudflare Workers Free](https://developers.cloudflare.com/workers/platform/pricing/), if you choose to use this backend. Both accounts must be yours. Install Node.js and use Wrangler 4.36.0 or newer.
3. From the portfolio's source folder, use PowerShell:

```powershell
cd gemini-proxy
Copy-Item wrangler.toml.example wrangler.toml
notepad wrangler.toml
```

Set a unique Worker name and distinct rate-limiter namespace IDs for your account. Set `GEMINI_MODEL` to the exact verified free-tier text model ID and set `GEMINI_FREE_TIER_CONFIRMED = "true"` only after confirming the account/model are free. This is an operator safety switch, not automated billing verification. The GitHub Pages origin is the scheme and hostname (`https://abhinayrasamsetti.github.io`), not the `/portfolio/` path. Remove development origins when deploying publicly. For a private hosted preview, add its exact HTTPS origin only if you intend to enable this mode there.

4. Run account login and create the Worker with the secret directly. The Cloudflare secret tool prompts securely; do not put the key on the command line or in `wrangler.toml`.

```powershell
npx wrangler@latest login
npx wrangler@latest secret put GEMINI_API_KEY
npx wrangler@latest deploy
```

If the CLI asks to create the named Worker, verify that it is your new project and confirm. If any prompt requests payment or an upgrade, stop. Keep your API key restricted to Gemini and revoke it if exposed. For local tests without external requests, run `node --test worker.test.mjs`. For local development with actual Gemini, `.dev.vars` is an ignored local file; do not commit it.

5. Wrangler returns a Worker URL. Set the **full endpoint including /ask** in the portfolio **root** before running your usual build. The URL is public configuration, not a secret:

```powershell
cd ..
$env:VITE_PORTFOLIO_GEMINI_PROXY_URL = "https://YOUR-WORKER.YOUR-SUBDOMAIN.workers.dev/ask"
npm run build
```

Deploy the portfolio through its existing GitHub Pages workflow after checking the browser. Set only the endpoint URL, never the API key, in the browser build. The default without this variable stays local-only. Smart Chat has one AI-assistance consent switch, off by default. Direct verified, private/restricted and unrelated questions stay local even when enabled. Deeper, mixed, ambiguous/unknown public-profile questions and specific details may call Gemini only after consent, with bounded fallback if unavailable, quota-limited, invalid or cancelled. The route is heuristic and model answers must be checked against evidence. Remove the variable and rebuild, or set the server confirmation flag to false and redeploy, to disable the Gemini call. Do not replace the private preview with a public deployment unless desired.

## Security checks and limits

- Exact allowed origin; POST-only JSON route; CORS preflight; no credentials in browser, no arbitrary actions or URL.
- 400-character input, 4 KiB body maximum, recognized topic IDs only, and no third-party context or transcript accepted. Recognizable secret patterns and obvious requests for private details are rejected before forwarding. This is not a complete sensitive-data detector.
- Edge-generated client IP is used for rate limiting; no forwarded-client header accepted as a substitute; no app logging of questions, IPs or keys. Separate shared bucket. Both rate-limit bindings and server-side model/key must be configured or the service refuses requests.
- Fixed server-side model, instructions and Google HTTPS endpoint; no tools, search, previous interaction ID or arbitrary model selection; no retries on error. Provider call aborted after 12 seconds; bounded transfer and output. Responses are plain text in JSON. Provider payloads, exceptions, IDs and credentials are never returned to the client.
- The `GEMINI_FREE_TIER_CONFIRMED` flag is not a provider billing check. It prevents accidental initial activation, but the owner must ensure that the project/model stays unpaid. Cloudflare edge limits are approximate per location.
- Offline mocked tests exercise success, strict validation and privacy boundaries. The provider account, model availability, Wrangler deployment, actual AI response quality and live quota behavior are not validated until you perform an authorized deployment.

Official documentation reviewed: [Gemini text generation](https://ai.google.dev/gemini-api/docs/text-generation), [API keys](https://ai.google.dev/gemini-api/docs/api-key), [pricing](https://ai.google.dev/gemini-api/docs/pricing), [rate limits](https://ai.google.dev/gemini-api/docs/rate-limits), [Interactions API](https://ai.google.dev/gemini-api/docs/interactions), [Cloudflare secrets](https://developers.cloudflare.com/workers/configuration/secrets/) and [rate-limit bindings](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/).

## Knowledge grounding and redirect policy

The shared public technology catalog in portfolio-knowledge.mjs and the curated facts in public-facts.mjs provide topic aliases, conceptual explanations and evidence limits, without model fine-tuning, raw resume/contact data or customer details. Browser and Worker use the same topic allowlist. Preserve compatibility_flags = ["fetch_redirect_error"] for older Worker compatibility dates; provider fetch uses redirect:error. Keep the example configuration disabled until the owner verifies a free-tier model; never copy a real key into client code or a repository.


## First-person digital portfolio voice

The server system instruction responds in Abhinay's approved first-person voice without implying he is personally live. It uses the public resume-derived facts, approved interests (including cooking), and explicit evidence limits. It does not claim unlisted dishes, acting roles, preferences, training, certifications, confidential information or real-time activities. The user-specific known movie-credit absence is answered locally, without a model call. Actual login-factor/credential and private home-address requests are blocked before forwarding; public passkey/technology explanations remain in scope.

The on-device client strips a plain-language explicit AI preference before forwarding only a consented public question and allowlisted topic. Browser voice recognition is separate from the proxy: it adds to an editable draft and cannot call Gemini by itself. Browser speech availability, processing, audio permission and physical recognition depend on the visitor's browser/device.
