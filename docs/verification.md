# Verification — 2026-12-07

- Final directory: `D:\VR-DEV\Sites\YellowRain`.
- `npm run build`: strict `vue-tsc --noEmit` and Vite production build passed in the final directory.
- The home page, archive, conversation detail, abilities and ice-town routes were opened in the browser.
- Full-text search for `磁场` returned the ice-town conversation. Opening it preserved the query and showed matching turns.
- A conversation turn expanded into the original user message and sanitized assistant Markdown.
- Resource demo: Snap, Manifest, Thread, Echo produced the expected final population of 5 from the initial 32 with the displayed illustrative parameters.
- A 390 × 844 viewport showed the responsive layout. The mobile menu opened, navigated to the ice-town route and closed. No horizontal overflow was observed.
- Browser console inspection returned no error or warning entries during the checked interactions.
- The collapsed mobile navigation is hidden from focus/accessibility navigation.
- Raw archive: 14 conversations, 52 readable turns, 97 text messages. One reply reaches the 20,000-character limit. Unavailable earlier turns and images are explicitly disclosed in the website and README.
- The development server listens on `127.0.0.1:5173`; no publication or remote push was performed.
