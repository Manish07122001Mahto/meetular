# Meetular

Meetular is a meeting platform that lets people from different parts of the world talk to each other without the language barrier getting in the way. While you are in a meeting, Meetular translates the audio in real time so every participant hears the conversation in their own language. You do not need to speak the same language to have a proper conversation.

## What it does

The core idea is simple: you join a meeting, pick your preferred language, and everything said by other participants gets translated into that language for you, live, as the conversation is happening. The platform handles user authentication, room creation and management, and the media streaming infrastructure that makes the real-time translation possible.

## How it is structured

The project is a monorepo with three separate services. Each lives in its own folder and can be worked on independently.

```
meetular/
├── backend/    Node.js + Express API
├── frontend/   React + Vite web app
└── sfu/        LiveKit media server
```

### Backend

The backend is a Node.js application built with Express 5. It handles user authentication, managing profiles, creating and joining rooms, and storing language preferences. Firebase is the primary database, Redis handles caching and session data, and emails go out through Nodemailer.

The source code inside `backend/src/` is organized into a few clear areas. `config/` has all the setup for external services like Firebase, Redis, and email clients. `common/` holds shared repositories, services, and utility functions that more than one feature needs. `core/` is where the actual business logic lives, split by feature (auth, room, profile, language) into controllers, services, and routes. `middleware/` has the auth verification, cookie parsing, and role-checking logic that runs before requests hit the controllers.

### Frontend

The frontend is a React 19 app built with Vite. It uses Redux Toolkit for state management, React Router for navigation, and Axios for API calls. The UI uses Framer Motion for animations, Radix UI for accessible components, and Sonner for toast notifications. The pages right now are Home, Login, Signup, and NotFound. There are protected and public route guards in place so unauthenticated users get redirected properly.

### SFU

The SFU folder contains a LiveKit server, which is the media layer responsible for handling WebRTC connections between participants in a meeting. It manages audio and video tracks, does bandwidth estimation, and forwards streams between people in real time. LiveKit is written in Go and is the piece that makes the actual audio conferencing work. If you need to change how the real-time media works or scale it out, this is where you look.

## Getting started

Each service has its own README with detailed setup instructions:

- [Backend setup](./backend/README.md)
- [Frontend setup](./frontend/README.md)
- [SFU (LiveKit) setup](./sfu/README.md)

If you are running this locally, start the SFU first, then the backend, then the frontend.

## Tech stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, Vite, Redux Toolkit, React Router, Axios |
| Backend | Node.js, Express 5, Firebase Admin, Redis, JWT |
| Media server | LiveKit (Go) |
| Auth | Firebase, JWT, bcrypt |
| Email | Nodemailer |
| Logging | Winston |

## Full project structure

```
meetular/
├── README.md
│
├── backend/
│   ├── index.js                    Entry point
│   ├── serviceAccountKey.json      Firebase credentials (not committed to git)
│   ├── postman/                    Postman collection and environment for API testing
│   └── src/
│       ├── config/
│       │   ├── clients/            Nodemailer and Redis client setup
│       │   ├── cors/               CORS configuration
│       │   ├── dbConfig/           Firebase initialization
│       │   └── logger/             Winston logger setup
│       ├── common/
│       │   ├── constant/           Route path constants
│       │   ├── enum/               Shared enumerations (roles, gender, email types)
│       │   ├── repositories/       Data access layer for user, room, profile, language
│       │   ├── service/            Shared email and Redis services
│       │   ├── templates/          HTML email templates
│       │   └── utilities/          JWT, OTP generation, token helpers
│       ├── core/
│       │   ├── controllers/        Request handlers for auth, room, profile, language
│       │   ├── routes/             Express routers for each feature
│       │   └── services/           Business logic for each feature
│       └── middleware/
│           ├── auth.middleware.js  JWT verification
│           ├── cookie.middleware.js
│           └── role.middleware.js  Role-based access control
│
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx                 Root component with route definitions
│       ├── main.jsx                Vite entry point
│       ├── assets/                 Images, flags, logo, animations
│       ├── common/
│       │   ├── api/                Axios service layer organized by feature
│       │   ├── config/             Firebase client config
│       │   ├── enum/               Base URL and gender enums
│       │   ├── hooks/              Custom hooks (Google login, scroll animation)
│       │   └── utils/              Shared helper functions
│       └── core/
│           ├── pages/              Home, Login, Signup, NotFound
│           ├── features/routing/   ProtectedRoute and PublicRoute components
│           ├── redux/              Redux store and auth slice
│           └── styles/             Global and app-level CSS
│
└── sfu/                            LiveKit media server (Go 1.24+)
    ├── cmd/server/                 Server entry point and CLI commands
    ├── pkg/
    │   ├── rtc/                    WebRTC participant, room, and transport logic
    │   ├── sfu/                    Core selective forwarding unit
    │   ├── routing/                Message routing and room allocation across nodes
    │   ├── service/                HTTP services, auth, room management
    │   ├── config/                 Server configuration
    │   └── telemetry/              Prometheus metrics and analytics
    └── test/                       Integration tests
```
