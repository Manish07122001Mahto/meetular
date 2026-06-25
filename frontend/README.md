# Meetular Frontend

This is the frontend for Meetular, the web app that users interact with. It is built with React 19 and Vite, connects to the Meetular backend API, and uses Firebase for client-side auth operations.

## Prerequisites

- Node.js 18 or higher
- npm
- The Meetular backend running (either locally or a deployed URL to point to)

## Setup

Clone the repo and install the dependencies:

```bash
git clone https://github.com/BrainWave-Lab/frontend.git
cd frontend
npm install
```

For the environment file, the structure with every key you need is already in `.env.example` in the repo. Just copy it to `.env` and fill in your own values.

```bash
cp .env.example .env
```

You can find all the Firebase values in your Firebase project settings under the "Your apps" section. All environment variables for Vite need to start with `VITE_` or they will not be available in the browser.

## Running the app

Start the development server:

```bash
npm run dev
```

The app will open at `http://localhost:5173`.

To build for production:

```bash
npm run build
```

The output goes into the `dist/` folder. You can preview the production build locally with `npm run preview`.

## Project structure

```
frontend/
├── index.html
├── vite.config.js
└── src/
    ├── App.jsx               Root component, sets up routes and Redux provider
    ├── main.jsx              Vite entry point
    ├── assets/               Logo, flag images, and animation files
    ├── common/
    │   ├── api/
    │   │   ├── config.js     Axios instance setup with base URL and interceptors
    │   │   └── feature/      Service functions per feature (auth, room, profile, language)
    │   ├── config/           Firebase client initialization
    │   ├── enum/             Base URL and gender enumerations
    │   ├── hooks/            Custom React hooks (Google login, scroll animations)
    │   └── utils/            Shared helper functions
    └── core/
        ├── pages/            Page components (Home, Login, Signup, NotFound)
        ├── features/routing/ ProtectedRoute and PublicRoute wrappers
        ├── redux/
        │   ├── store.js      Redux store with persist config
        │   └── slices/       Auth slice for user session state
        └── styles/           Global CSS and app-level styles
```

## Pages

| Page | Path | Notes |
|------|------|-------|
| Home | `/` | Main app page, requires login |
| Login | `/login` | Redirects to home if already logged in |
| Signup | `/signup` | Redirects to home if already logged in |
| Not Found | `*` | 404 fallback for unknown routes |

## Branches

- `main`: stable and tested, this is what gets deployed
- `dev`: the integration branch where feature branches get merged and tested before going to main
