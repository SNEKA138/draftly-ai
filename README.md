# Draftly AI

**Write Smarter. Communicate Better.**

An AI-powered email assistant — generate, rewrite, improve, and summarize professional
emails using Google's Gemini API. Full MERN stack: React + Tailwind frontend, Node/Express/MongoDB backend, JWT auth.

## Features

- Email/password auth (JWT, bcrypt password hashing)
- AI Email Generator (recipient, purpose, tone, length, instructions)
- Email Improver (grammar, professional, friendly, formal, shorter, longer)
- Tone Converter (professional, formal, friendly, confident, persuasive, polite)
- Meeting Notes → follow-up email + summary + action items
- Templates library (save, favorite, search, edit, delete)
- History with search/filter, favorite, copy, delete
- AI Assistant chat (ChatGPT-style, with suggested prompts)
- Profile management
- Dashboard with usage stats and recent activity

## Project Structure

```
draftly-ai/
├── backend/          Express API, MongoDB models, JWT auth, Gemini integration
└── frontend/          React app (CRA), Tailwind CSS, React Router, Context API
```

## Getting Started

### 1. Backend

```bash
cd backend
cp .env.example .env
# edit .env: set MONGO_URI, JWT_SECRET, and GEMINI_API_KEY (get one at
# https://aistudio.google.com/app/apikey)
npm install
npm run dev        # nodemon, http://localhost:5000
```

Requires a running MongoDB instance (local `mongod`, or a MongoDB Atlas connection string).

### 2. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm start           # http://localhost:3000
```

### 3. Try it out

1. Open http://localhost:3000 — you'll land on the login screen (no public landing page).
2. Click "Sign Up" to create an account.
3. Use the sidebar to try Generate Email, Improve Email, Tone Converter, Meeting Notes,
   Templates, History, AI Assistant, and Profile.

## Environment Variables

**backend/.env**
| Variable | Description |
|---|---|
| `PORT` | API port (default 5000) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Long random string for signing JWTs |
| `JWT_EXPIRES_IN` | Token lifetime, e.g. `7d` |
| `GEMINI_API_KEY` | Google Generative AI API key |
| `CLIENT_URL` | Frontend origin, for CORS (default `http://localhost:3000`) |

**frontend/.env**
| Variable | Description |
|---|---|
| `REACT_APP_API_URL` | Backend API base URL (default `http://localhost:5000/api`) |

## Notes on this build

This is a complete, runnable scaffold with every core flow wired end-to-end (auth →
protected routes → AI calls → save/history → templates). Both the backend and the
frontend production build were verified to install and compile cleanly.

A couple of things worth knowing if you extend it:
- The AI Assistant chat currently keeps conversation state in memory per-session rather
  than persisting full chat threads to the database — easy to add if you want history there too.
- Google OAuth login is present in the UI but not wired to a real OAuth flow — the button
  is there for you to connect (e.g. via Passport.js or Google Identity Services) when you're ready.
- Multer is included in the backend dependencies for future avatar/file uploads, but the
  profile page currently updates the avatar via a URL/text field rather than file upload.

## Tech Stack

- **Frontend:** React 18, React Router 6, Tailwind CSS, Axios, React Icons, React Toastify, Context API
- **Backend:** Node.js, Express, MongoDB + Mongoose, JWT, bcryptjs, express-validator, Multer, `@google/generative-ai`
