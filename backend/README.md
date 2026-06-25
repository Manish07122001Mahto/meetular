# Meetular Backend

This is the backend API for Meetular. It handles user authentication, room creation and management, user profiles, and language preferences. The server is built with Node.js and Express 5, uses Firebase as the primary database, and relies on Redis for caching.

## Prerequisites

Make sure you have these installed before starting:

- Node.js 18 or higher
- npm
- A Redis instance (local or cloud, Redis Cloud works fine)
- A Firebase project with a service account key

## Setup

Clone the repo and install the dependencies:

```bash
git clone https://github.com/BrainWave-Lab/backend.git
cd backend
npm install
```

For all config files, the structure and every key you need is already provided in the example files included in the repo. You just need to copy each one and fill in your own values.

**Environment variables:** copy `.env.example` to `.env` and update the values.

```bash
cp .env.example .env
```

The example file has comments explaining what each variable is for. A note on the Gmail password: it needs to be an App Password from your Google account, not your regular login password. You can generate one under your Google account security settings after enabling two-factor authentication.

**Firebase service account:** copy `serviceAccountKey.example.json` to `serviceAccountKey.json` and replace the placeholder values with the real ones from your Firebase project. Download the actual key file from the Firebase console under Project Settings > Service accounts. This file is in `.gitignore` so it will not be committed.

## Running the server

Start with hot reload for development:

```bash
npm start
```

The server runs on port 8000 by default. You can change this in your `.env` file. When `NODE_SERVER_ENV` is set to `development`, you get more verbose logging.

## Project structure

```
backend/
├── index.js                  Entry point, wires everything together
├── serviceAccountKey.json    Firebase credentials (not committed)
├── postman/                  Postman collection and environment files
└── src/
    ├── config/
    │   ├── clients/          Redis and email client initialization
    │   ├── cors/             CORS settings
    │   ├── dbConfig/         Firebase setup and connection
    │   └── logger/           Winston logger configuration
    ├── common/
    │   ├── constant/         Route path constants used across the app
    │   ├── enum/             Enumerations for roles, gender, email types
    │   ├── repositories/     Database access layer for each entity
    │   ├── service/          Shared services (email sending, Redis operations)
    │   ├── templates/        HTML email templates for OTP and welcome emails
    │   └── utilities/        JWT helpers, OTP generation, token extraction
    ├── core/
    │   ├── controllers/      Route handlers for auth, room, profile, language
    │   ├── routes/           Express routers for each feature
    │   └── services/         Business logic for each feature
    └── middleware/
        ├── auth.middleware.js   Verifies JWT on protected routes
        ├── cookie.middleware.js Parses incoming cookies
        └── role.middleware.js   Checks user roles for restricted routes
```

## API routes

The API has four main route groups. Import the Postman collection from the `postman/` folder to see all available endpoints with example requests.

| Route group | Base path |
|-------------|-----------|
| Auth | `/api/auth` |
| Profile | `/api/profile` |
| Room | `/api/room` |
| Language | `/api/language` |

## Branches

- `main`: stable and tested, this is what gets deployed
- `dev`: the integration branch where feature branches get merged and tested before going to main
- `mongodb-server`: an older version of the backend that used MongoDB, kept for reference
