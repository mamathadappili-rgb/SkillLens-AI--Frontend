# SkillLens AI — Resume Intelligence

A responsive React + Vite frontend for resume analysis, job matching, and interview practice.

## Run locally

1. Extract this ZIP.
2. Open the `skilllens-ai` folder in VS Code.
3. Open the terminal in that folder and run:

```bash
npm install
npm run dev
```

4. Open the localhost URL printed by Vite (usually http://localhost:5173).

## Backend connection

The frontend uses `http://localhost:5000` by default. To change it, create a `.env` file based on `.env.example` and set:

```env
VITE_API_BASE_URL=http://localhost:5000
```

Resume analysis endpoint: `POST /api/resume/analyze` (multipart fields: `resume`, `job_description`).

If the backend is unavailable, the resume is read in the browser and its keywords are matched with the target role (see `src/analyzer.js`). Scanned image PDFs are read with OCR (English, first 5 pages). OCR downloads its language files on first use, so it needs internet.


## Light and dark appearance
Use the sun/moon control in the top navigation to switch between Light mode and Dark mode.
Your preference is saved in the browser, so it remains selected when you reopen the app.


## Account features added
- Registration and sign-in screens
- Profile name editing
- Logout and session persistence in the current browser
- Light/dark theme preference in Settings
- Turquoise logo at `public/skilllens-logo.png`

**Demo note:** This frontend-only account flow stores credentials in browser localStorage. It is for demonstration only, not production security. For a real deployment, connect authentication to a secure backend and store hashed passwords server-side.

## Included frontend modules
- User registration and login (browser-local demo authentication)
- Dashboard with workspace shortcuts and resume statistics
- PDF/DOCX resume upload and job-description analysis
- Job matching view with match score, matched skills, missing skills, and recommendations
- AI mock interview with five questions, speech input, and spoken question playback
- User profile, light/dark theme, responsive navigation, and logout

## Important implementation note
RAG and multi-agent orchestration are currently frontend prototypes/previews. They need corresponding backend services, data processing, and model integrations before they can produce live AI results. Resume analysis uses the configured backend endpoint; demo fallback content is labelled in the interface.


## LLM setup (Ollama)
1. Install Ollama from https://ollama.com
2. Run `ollama pull llama3.2`
3. Terminal 1: `npm run server`
4. Terminal 2: `npm run dev`

Skill extraction and the AI Assistant both use the local model. Without it, analysis falls back to keyword matching and the assistant gives basic offline answers.
