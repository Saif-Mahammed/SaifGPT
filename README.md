# SaifGPT

A local conversational experiment by Saif Mahammed. The redesigned interface supports arithmetic, jokes, facts, and riddles. It is a rule-based assistant, not a general-purpose language model. Messages stay in page memory; no chat request is sent to a server.

## Run

Use Node.js 24 (`nvm use`), then `npm ci` and `npm run dev`.

Check `npm test`, `npm run lint`, and `npm run build`. Deploy the `dist` output. `vercel.json` configures the Vite build and basic response headers. No API credentials are required.

## Behavior

Arithmetic uses a bounded parser without eval or dynamic JavaScript execution. It supports signed decimals, parentheses, precedence, and right-associative powers. Invalid syntax, division by zero, and non-finite results return explanatory errors. Unsupported questions are identified explicitly instead of returning fabricated capability claims.

Conversations can be cleared with New conversation. Responses can be copied when browser clipboard access is available. Enter sends; Shift+Enter inserts a newline. Mobile layout, keyboard focus, IME composition, and reduced motion are supported.

The original experimental datasets remain in `src/AI` for preservation; the redesigned interface uses `src/lib/assistant.js`. This repository originally tracked generated dependencies; do not commit local node_modules or dist changes. Production installation must use the lockfile.
