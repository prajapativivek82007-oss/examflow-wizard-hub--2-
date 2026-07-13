ExamFlow Wizard Hub — Prototype (static build)
==============================================

This is a compiled single-page app using ES modules, so browsers will NOT
run it if you just double-click index.html (file:// blocks module scripts).
Start a tiny local server first:

  Option A — Python (built-in on macOS/Linux, or install from python.org):
      python3 serve.py
      # then open http://localhost:8000

  Option B — Node.js:
      node serve.js
      # then open http://localhost:8000

  Option C — any static server, e.g.:
      npx serve .

All screens/routes (dashboard, eligibility, exam-form, etc.) work through
client-side routing once the app is served over http://.
