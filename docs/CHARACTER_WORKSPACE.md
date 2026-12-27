# Ask Abhinay character workspace

Inline and floating chat share the browser-tab conversation, Chat/Terminal mode and curated knowledge. The character is a decorative graphical guide, not an independent AI model.

| Asset | State | Meaning |
|---|---|---|
| public/assistant-character/idle.webp | idle | No active question |
| public/assistant-character/reading.webp | reading | Composer focused; typing activates brief motion |
| public/assistant-character/thinking.webp | thinking | Brief curated-answer reaction or pending opted-in request |
| public/assistant-character/searching.webp | searching | Gemini proxy still processing (not a claim of web search) |
| public/assistant-character/answering.webp | answering | Answer exists in conversation |
| public/assistant-character/unsure.webp | unsure | Limited answer or controlled proxy fallback |

All six images are 512×512 WebP. The assets load locally; pose changes generate no AI provider or animation service requests.

Focus/input events update reading/typing. A pending Gemini response begins thinking; a longer wait changes to searching. On success the character answers; quota, invalid responses, cancellation or unreachable proxy show unsure with curated fallback. Short reaction windows expire naturally and focus returns reading or idle. A simulated Terminal is separate from AI calls and cannot execute system commands.

React state controls poses; CSS motion honors global pause and reduced-motion preference. Decorative graphics are aria-hidden, with answer/status text in an accessible live log. Both inline and modal have unique controls, shared conversational state, native dialog navigation and responsive compact layout. All six WebP images decoded correctly during actual localhost checks, and desktop/mobile/narrow widths (1440, 390, 320) did not overflow. The earlier browser verification covered active, paused and reduced motion, all character states, typing and mocked error/cancel transitions.


## Rotating "Did you know?" facts

Both inline and floating Chat display a compact shared rotating public-fact strip. Ten professional/approved personal facts cycle every 5.5 seconds while the workspace is visible. No network, model, or external animation calls are required. Manual Next and Pause/Resume controls are keyboard accessible; the strip has a static accessible label and is not repeatedly announced by the conversation's live region. Global pause or reduced-motion preference prevents automatic rotation and visual transitions. Manual Next remains available. Terminal mode hides the strip and returning to Chat preserves its state.

The strip uses a short entrance opacity/translate transition and takes a fixed space in the workspace; the chat log remains internally scrollable and the composer is not covered. The longest facts wrap on narrow displays. Fresh localhost browser checks verified every fact in inline and floating modes at 1280×720, 390×844 and 320×720 reduced motion (60 layout checks), minimum chat-log heights 112/234/90 px respectively, visible composer, no width overflow, and zero unintended network or model calls. A separate modal test verified automatic rotation, six-second pause, resume, and global motion pause.


## One Smart Ask composer

Separate Portfolio guide / Ask with Gemini answer-mode buttons have been removed. The compact shared Enable AI assistance switch is off on a fresh page and carries a free-tier content-use disclosure. Known direct facts, greetings and unsupported restricted/unrelated requests remain local even while the switch is enabled. A single composer selectively sends deeper, comparative, mixed, ambiguous or insufficiently answered public-profile questions to the already configured proxy only with consent. Source badges distinguish Verified portfolio, limited-evidence Portfolio guidance and AI-assisted Gemini. With consent off, a local answer can explain the evidence boundary and suggest the optional assistance. The AI request's mascot thinking/searching states only represent the genuine pending call; the local answer still receives its brief decorative reaction without network. Consent goes across inline/modal, not separate providers or mode histories.

The final actual localhost smart-control checks at 1280×720, 390×844 and 320×720 with reduced motion retained the fact strip, shared switch, Terminal/Chat state, visible composer, no overflow and no JS errors or unintended network. In intercepted tests each unknown/mixed question caused exactly one opted-in mock call while straightforward acting, Atlas, Nutanix, certifications, salary and trivia questions caused none. Browser mock error/quotas/cancel fallback remained intact.


The final handoff uses human-readable copy instead of exposing technical routing terms. During a genuine pending request it displays "This question needs a more tailored answer. Ask Abhinay’s AI assistant is reviewing your public portfolio context…" with the AI-assisted label. With AI assistance off, an unknown/insufficient public question can show "Let’s explore this with AI" and a clear non-coercive enable-and-ask-again note; useful related local facts remain present. Private and clearly unrelated questions do not invite AI. Provider failure, quota, timeout and cancellation display concise state-specific copy and preserve what the portfolio can verify.


## Voice input and event-driven message motion

The chat composer has one shared browser speech-to-text controller. The mic is intentionally user-triggered and exists only in Chat, not Terminal. Supported browsers use SpeechRecognition or webkitSpeechRecognition; unsupported browsers have a disabled mic and usable typed input. The browser vendor may process audio online. No audio is stored by this portfolio, no separate stream is collected, and no Gemini API call occurs until the visitor intentionally presses Ask with the appropriate permission.

Listening displays a mic stop action, a decorative waveform (not actual volume measurement), a concise status and separate interim text. Final recognized text is appended once to the editable draft, capped at 400 characters; the visitor can edit before sending. Stop permits final recognition results to arrive before finishing; cancel aborts and ignores stale events. Permission denial, unsupported browser, no speech, network error, close/reset, workspace change and unmount are handled without hidden listening. Inline mic availability follows actual composer visibility; modal controls share the same recognition instance. A short state-driven listening pulse, transient transcription indicator and character listening/reading pose reflect genuine UI events only.

Actual new user messages animate with a brief upward fade/scale settle. Incoming content appears immediately in the live conversation log with a gentle entrance; there is no artificial delay or simulated token-by-token generation. The log smoothly settles for new entries when motion is active. Old history does not replay on modal reopen or reload. All motion honors global pause and reduced-motion preference. Narrow-screen layout reserves space for voice status, consent and composer; transcript scrolls internally.

References: MDN Web Speech Recognition API, https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition . Some browsers use server-based recognition and feature availability varies; physical microphone accuracy was not tested in headless automated checks.

## Abhinay Explorer and composer companion

Both chat surfaces now show the same eight-topic Explorer (Architecture, AIOps, Atlas, Career, Skills, Acting, Cooking and Education). Selecting a node places an editable question in the shared draft and focuses the input; it never submits or invokes Gemini. The central AB orbit is decorative and honors global pause and reduced motion. The compact character is anchored beside the composer, so the six poses react near typing, dictation and response controls. The fact strip and shared consent remain above the scrollable transcript. Terminal mode remains unchanged.

## Seated composer companion

All six poses were regenerated as original full-body, transparent 512x512 WebP illustrations. Each pose has an illustrated red-brown brick wall built into the transparent artwork, a consistent coping/seat line approximately 345px from the top and a centered thigh position. The composer reserves the measured opaque width of the illustrated wall, aligns its coping with the input top and touches its right edge to the input left border. Only transparent sprite padding extends under the field, which is layered above it; the wall and dangling legs never cover typed text, mic or Ask. There is no separate CSS wall or doubled support. The old hard-coded blink graphic was removed because it does not match the new eyes. Existing CSS thinking, typing, page/search and answer reactions stay intact; the full integrated illustration uses smaller seated movement to keep the brick wall visually grounded. The companion's current state and real dictation feedback occupy the headroom beside the figure, not extra vertical rows. Reduced motion and motion pause disable animations. No changes to Gemini, Worker, consent, voice handling or model calls.

### Equal-height wall and activity row

The original six approved brick-wall sprites are unchanged. A separate SVG pattern extension samples actual bricks from the idle artwork beneath the figure and uses a ResizeObserver on the input to match its outer top, bottom and left edge regardless of device or focus. The character is never stretched, and no decorative support covers the editable field. Typing/pending activity dots now occupy their own inline slot after the status label, not an absolute overlay near the character; voice feedback still replaces that label while listening. Global/reduced-motion controls continue to govern animated dots and seated reactions.

## Articulated character rig (face-preserving)

The exact six approved face/body/brick sprites remain the foundation. While motion is enabled, a local 512-unit SVG composition clips native lower-leg pixels (pants and shoes) into separately pivoted joints, and clips selected wrist/hand pixels for gesture movement. The exposed wall uses the existing illustrated brick face, rather than stretching the whole image. Original facial silhouette, hair, nose, body and coping stay anchored. The six newly generated motion illustrations are included in the local asset folder; blink is drawn precisely inside the original eye contours, while the generated eyelid variations are retained as design assets; wave/thumbs-up artwork is clipped to the wrist/hand on the original answering pose. The new full-frame heads are never displayed, and independent original limbs provide explanation and foot-swing movement. No generated variant alters the approved face.

A single-line input caret tracker measures the actual insertion position with browser font metrics, active selection direction, visible width and scrollLeft. Focus, typing, pointer selection, arrow/home/end keys, backspace, and scroll/selection updates coalesce through requestAnimationFrame; bounded pupils move smoothly toward the measured visible position. Each pose has traced eye contours with open, half-closed and closed states; natural blinks are timer-driven and independent of user typing. Real answers trigger a short original-hand explanation or greeting-wave followed by a cropped thumbs-up reaction, while idle legs periodically swing. Existing reading/thinking/searching/answer/limited and microphone states remain tied to genuine UI events.

The controller stops offscreen, on tab visibility changes, on workspace unmount, when the other chat surface opens, and when motion is paused or reduced. It cancels timers, requestAnimationFrame and event listeners; static original art is restored. No additional model or external animation requests; all images are served locally. Real browser tests exercise caret endpoints, backwards selection, backspace, blink sequence, independent leg transform, cropped wave/thumb gesture while using original answering base, composer wall geometry, terminal/dialog cleanup, and reduced/global pause. Physical mic recognition remains browser/device dependent.

Final tuning: the wall now retains a small 8–9 px gap from the actual input border, leaving approximately 4–6 px outside its focus ring, instead of colliding with the rounded outline. Its vertical bounds still match the field. The original neutral eye artwork remains unchanged; only the two measured reading pupils are recreated at their original size and low position, with a subtle 4.5-native-pixel horizontal range keyed to the actual caret and a tiny vertical adjustment. Original sclera/eyeball outlines are not replaced. Leg and hand joints spend most of each cycle at rest and make brief 1.4–1.8 degree micro-motions; an occasional foot kick is limited to three degrees. This intentionally avoids a staring expression, perpetual pendulum swing or whole-wall bounce.
