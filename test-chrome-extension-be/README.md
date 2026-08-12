# test-chrome-extension backend

This folder contains a minimal FastAPI backend used for local testing.

Requirements
- Python 3.8+

Install dependencies:

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

Run the server:

```bash
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

Endpoint:

- GET /api/test → returns a simple JSON response confirming the backend is working.
