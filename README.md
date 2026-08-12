# test-chrome-extension (Next.js frontend + FastAPI backend + Chrome Extension)

This repository demonstrates a simple setup to test communication between:

- Chrome Extension → FastAPI backend
- Next.js frontend → FastAPI backend

Folders

- `test-chrome-extension-be/` — FastAPI backend
- `test-chrome-extension-fe/` — Next.js frontend (already created)
  - `test-chrome-extension-fe/extension/` — Chrome Extension popup files

Quick start

1. Start the FastAPI backend

```bash
cd test-chrome-extension-be
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

2. Start the Next.js frontend

```bash
cd test-chrome-extension-fe
npm install
npm run dev
```

3. Load the Chrome Extension (Developer Mode)

- Open Chrome → Extensions → Developer mode (top-right) → Load unpacked
- Choose the folder: `test-chrome-extension-fe/extension`
- Click the extension icon and open the popup

4. Test

- In the extension popup, click "Test Backend" — it will call `http://localhost:8000/api/test` and display the JSON response.
- In the Next.js app (open `http://localhost:3000`), click "Call Backend" — it will call the same endpoint and show the response.

Configuration

- The frontend reads `NEXT_PUBLIC_BACKEND_URL` (use `.env.local`) and falls back to `http://localhost:8000`.
- The extension reads `test-chrome-extension-fe/extension/config.json` for the `backendUrl`.

Development notes — using the Next.js app as the popup

- For development the extension popup embeds the running Next.js app (served at `http://localhost:3000`) via an iframe. This keeps the exact same UI and React code inside the extension popup during development.
- To use this flow:
  1. Run the FastAPI backend (`uvicorn ... :8000`).
  2. Run the Next.js dev server (`npm run dev`).
  3. Load the extension from `test-chrome-extension-fe/extension`.

Why iframe? Because the Next.js `app/` router expects a running Node server and isn't trivially exported to static HTML. Embedding the running app into the extension popup lets you continue using Next.js without rewriting or migrating pages. For a distributable extension you have two choices:

1. Host the built Next.js site on a web server and set the popup to iframe that hosted URL (update `manifest.json` and `config.json`).
2. Migrate to the `pages/` router and use `next export` to generate static HTML, then copy the exported files into the extension folder. This is more work but yields a fully self-contained extension.

Packaging for production (recommended quick option)

- Build and host the Next.js app (e.g., on a local static server or remote host), then update the extension `popup.html` iframe `src` to point at the hosted URL. Load the unpacked extension and it will display the hosted UI inside the popup.

Notes on CORS and permissions

- The FastAPI backend uses permissive CORS for local testing (`allow_origins: ["*"]`). The extension manifest includes `host_permissions` and an adjusted `content_security_policy` so the popup can frame and call `http://localhost:3000` and `http://localhost:8000` during development.


Notes

- CORS is configured permissively for local testing (`allow_origins: ["*"]`). Restrict this in production.
