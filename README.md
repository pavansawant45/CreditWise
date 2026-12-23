# CreditWise

A full-stack web app that helps people understand their credit health and learn how to improve it.

You enter your credit limit, balance and payment details. CreditWise calculates your credit utilization, explains what to work on and why, and keeps a history of your changes.

**Educational use only.** CreditWise does not calculate or provide an official CIBIL or credit bureau score, and it does not promise score increases.

## Contents

- [Key features](#key-features)
- [Screenshots](#screenshots)
- [Technologies](#technologies)
- [Architecture](#architecture)
- [Run it locally](#run-it-locally)
- [Environment variables](#environment-variables)
- [Scripts](#scripts)
- [API endpoints](#api-endpoints)
- [Database](#database)
- [Security notes](#security-notes)
- [Limitations](#limitations)
- [Troubleshooting](#troubleshooting)

## Key features

| Page | Address | What it does |
|---|---|---|
| Dashboard | `/` | Shows score, utilization, payments, progress and the top advice |
| Financial Profile | `/profile` | Saves your financial details, with validation in both the form and API |
| Recommendations | `/recommendations` | Lists advice from visible rules, with the reason for each item |
| Score Simulator | `/simulator` | Shows whether a change usually helps or hurts, without inventing score points |
| Progress Tracker | `/progress` | Charts your score and utilization each time you save a change |

- **User accounts.** Users can register, log in and log out.
- **Private financial data.** Each user has their own financial profile and progress history.
- **Your own data.** Scores are entered by users. CreditWise does not fetch or verify bureau data.
- **Clear recommendations.** Advice is generated using visible, rule-based logic.
- **Clear sample data.** Sample values are used only where explicitly labelled.
- **Clear errors.** If the backend or database is unavailable, pages show an error instead of silently displaying sample data.
- **Mobile layout.** Small screens get a bottom navigation bar.

## Screenshots

Screenshots will be added here.

| Page | File to add |
|---|---|
| Dashboard | `docs/screenshots/dashboard.png` |
| Financial Profile | `docs/screenshots/financial-profile.png` |
| Recommendations | `docs/screenshots/recommendations.png` |
| Score Simulator | `docs/screenshots/score-simulator.png` |
| Progress Tracker | `docs/screenshots/progress-tracker.png` |

After adding the files, replace the note and table above with:

```markdown
![Dashboard](docs/screenshots/dashboard.png)
![Financial Profile](docs/screenshots/financial-profile.png)
![Recommendations](docs/screenshots/recommendations.png)
![Score Simulator](docs/screenshots/score-simulator.png)
![Progress Tracker](docs/screenshots/progress-tracker.png)
```

Use made-up numbers in screenshots. Do not publish real credit scores, limits or balances.

## Technologies

| Part | Technology |
|---|---|
| Frontend | React 19, Vite 8, React Router 7, Axios, Recharts, Lucide icons, plain CSS |
| Backend | Node.js, Express 5, CORS, dotenv, bcryptjs, jsonwebtoken, cookie-parser |
| Database | MongoDB with Mongoose 9 |
| Authentication | JWT, HTTP-only cookies, CSRF protection |
| Quality | ESLint 10 in both apps |

Everything is written in JavaScript.

## Architecture

```text
Browser
  React pages and components
        |
        v
  AuthContext and Axios services
        |
        | /api requests, cookies, CSRF token
        v
Express API (backend)
        |
        v
  Routes
        |
  Authentication and CSRF middleware
        |
  Controllers
        |
  Models (Mongoose)
        |
     MongoDB
        |
  Recommendation services
```

1. A page requests data through a function in `frontend/src/services/`.
2. Axios sends the request to `/api`. During local development, Vite forwards it to the backend.
3. The authentication middleware verifies the user's JWT cookie for protected routes.
4. CSRF middleware checks write requests before they reach the controllers.
5. Controllers access only the financial data belonging to the authenticated user.
6. Mongoose validates and saves the data in MongoDB.

When a profile is saved, the frontend sends two requests: one saves the profile, and the next adds a snapshot to the user's history.

### Authentication flow

- Users register with their name, email and password.
- Passwords are hashed using bcrypt before being stored.
- After login or registration, the backend creates a JWT and sends it in an HTTP-only cookie.
- The frontend checks the current session using `/api/auth/me`.
- A CSRF token is used to protect requests that modify data.
- Logging out clears the authentication and CSRF cookies.

### Folder structure

```text
CreditWise/
├── backend/
│   ├── config/           Database connection
│   ├── controllers/      Authentication, profile, history and recommendations
│   ├── middleware/       Authentication, CSRF, database check and error handling
│   ├── models/           User, financial profile and snapshot models
│   ├── routes/           API and authentication routes
│   ├── services/         Recommendation rules
│   ├── utils/            Authentication configuration and calculations
│   ├── .env.example
│   ├── eslint.config.js
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/           Favicon
│   ├── src/
│   │   ├── components/   Reusable UI pieces, including authentication
│   │   ├── context/      Authentication context
│   │   ├── data/         Sample data
│   │   ├── hooks/        Shared React hooks
│   │   ├── pages/        Login, registration and application pages
│   │   ├── services/     API and authentication requests
│   │   ├── styles/       CSS for each area
│   │   ├── utils/        Calculations, simulator rules and validation
│   │   ├── App.jsx       Page routes
│   │   ├── index.css     Colours and base styles
│   │   └── main.jsx      Starts React
│   ├── .env.example
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── docs/screenshots/     Images for this README
├── .gitignore
└── README.md
```

## Run it locally

### What you need

- [Node.js](https://nodejs.org/) 20.19 or newer in the 20.x line, 22.13 or newer in the 22.x line, or 24 or newer.
- MongoDB, either [installed locally](https://www.mongodb.com/docs/manual/installation/) or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster.

### 1. Get the code

```bash
git clone https://github.com/pavansawant45/CreditWise.git
cd CreditWise
```

### 2. Start the backend

Start MongoDB first if it is installed on your computer. Then run:

```bash
cd backend
npm install
cp .env.example .env
```

In Windows Command Prompt, use `copy .env.example .env` instead of `cp`.

Open `backend/.env` and configure the required values:

- `MONGODB_URI`: Your MongoDB connection string.
- `JWT_SECRET`: A strong, randomly generated secret.

Do not commit your actual `.env` file.

Start the backend:

```bash
npm run dev
```

You should see messages indicating that MongoDB is connected and the server is running at:

```text
http://localhost:5001
```

### 3. Start the frontend

Leave the backend running. Open a second terminal in the `CreditWise` folder and run:

```bash
cd frontend
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```

Create an account or log in to access your financial dashboard.

### Try the production build

With the backend still running, stop the frontend development server and run:

```bash
npm run build
npm run preview
```

Open `http://localhost:4173`.

This is only a local check of the production build, not a way to host the app.

### Start again with a fresh local database

The following command permanently deletes all data in the local `creditwise` database, including users, financial profiles and history snapshots.

Only run it if you want to reset your local database:

```bash
mongosh creditwise --eval "db.dropDatabase()"
```

## Environment variables

Restart the backend after changing its `.env` file.

**`backend/.env`**

| Variable | Purpose | Example or default |
|---|---|---|
| `PORT` | Port the API runs on | `5001` |
| `MONGODB_URI` | MongoDB connection string. Required | `mongodb://127.0.0.1:27017/creditwise` |
| `CLIENT_URL` | Frontend address allowed by CORS | `http://localhost:5173` |
| `JWT_SECRET` | Secret used to sign and verify JWTs. Required | Generate a strong random secret |
| `JWT_EXPIRES_IN` | JWT expiration time | `1h` |
| `COOKIE_SAME_SITE` | SameSite cookie setting | `lax` locally |
| `COOKIE_SECURE` | Whether cookies require HTTPS | `false` locally |
| `AUTH_COOKIE_NAME` | Authentication cookie name | `creditwise_auth` |
| `CSRF_COOKIE_NAME` | CSRF cookie name | `creditwise_csrf` |
| `AUTH_COOKIE_MAX_AGE_MS` | Authentication cookie lifetime in milliseconds | `3600000` |

Optional JWT settings:

- `JWT_ISSUER`
- `JWT_AUDIENCE`

For production deployments using separate frontend and backend domains, configure cookies with `COOKIE_SAME_SITE=none` and `COOKIE_SECURE=true`. HTTPS is required for secure cookies.

**`frontend/.env`** (optional; defaults work locally)

| Variable | Purpose | Default |
|---|---|---|
| `BACKEND_URL` | Where the Vite server forwards `/api` requests | `http://localhost:5001` |
| `VITE_API_BASE_URL` | Base URL used by Axios | `/api` |

The `/api` forwarding is configured for local development and preview. If the frontend and backend are hosted at different addresses, set `VITE_API_BASE_URL` before building the frontend and `CLIENT_URL` in the backend.

Never put secrets in variables starting with `VITE_`, because they are exposed in the frontend build.

## Scripts

| Folder | Command | What it does |
|---|---|---|
| `backend` | `npm run dev` | Runs the API and restarts on file changes |
| `backend` | `npm start` | Runs the API without watching |
| `backend` | `npm run lint` | Checks the code with ESLint |
| `frontend` | `npm run dev` | Runs the Vite development server |
| `frontend` | `npm run build` | Creates a production build in `dist/` |
| `frontend` | `npm run preview` | Serves the production build locally |
| `frontend` | `npm run lint` | Checks the code with ESLint |

The backend runs directly on Node.js, so it has no build step.

## API endpoints

The local base URL is `http://localhost:5001`.

All requests and responses use JSON. Authentication uses cookies, and write requests are protected by CSRF validation.

### Authentication

| Method | Path | What it does | Success |
|---|---|---|---|
| GET | `/api/auth/csrf` | Gets a CSRF token | 200 |
| POST | `/api/auth/register` | Registers a new user | 201 |
| POST | `/api/auth/login` | Authenticates a user | 200 |
| POST | `/api/auth/logout` | Logs out the current user | 200 |
| GET | `/api/auth/me` | Returns the currently authenticated user | 200 |

### Financial data

These endpoints require authentication.

| Method | Path | What it does | Success |
|---|---|---|---|
| GET | `/api/profile` | Returns the current user's profile, or `null` if there is none | 200 |
| PUT | `/api/profile` | Creates or updates the current user's profile | 201 or 200 |
| GET | `/api/recommendations` | Builds recommendations from the current user's profile | 200 |
| GET | `/api/history` | Returns the current user's snapshots, oldest first | 200 |
| POST | `/api/history` | Adds a snapshot if the profile has changed | 201 or 200 |

### `GET /api/health`

Reports the API and database status.

Example response:

```json
{
  "status": "ok",
  "message": "CreditWise API is running",
  "database": "connected",
  "timestamp": "2026-12-23T10:00:00.000Z"
}
```

This endpoint is public and reports whether the database is connected or disconnected.

### `PUT /api/profile`

Send the financial profile fields. Only `creditScore` is optional.

Example request:

```json
{
  "creditScore": 718,
  "totalCreditLimit": 300000,
  "outstandingBalance": 114000,
  "activeCreditAccounts": 4,
  "missedPayments": 0,
  "paymentStatus": "up-to-date"
}
```

The response contains the saved profile with the same fields, along with `creditUtilization`, `createdAt` and `updatedAt`.

The profile is always associated with the authenticated user. The client cannot choose another user's profile owner.

### `GET /api/recommendations`

Builds recommendations using the authenticated user's saved profile.

Example recommendation:

```json
{
  "id": "reduce-utilization",
  "title": "Reduce high credit utilization",
  "priority": "medium",
  "reason": "You are using 38% of your credit limit. A common guideline is 30% or less.",
  "actions": [
    "Paying ₹24,000 off your balance would bring you to 30%.",
    "Pay part of the bill before the statement date, so a lower balance may be reported."
  ]
}
```

The full response is `{ "recommendations": [ ... ] }`.

The rules are in `backend/services/recommendationService.js`.

| Rule | Priority |
|---|---|
| A payment is overdue now | `high` |
| 1 or more missed payments in 12 months | `high` |
| Utilization above 30% | `medium`, or `high` above 50% |
| No missed payments and nothing overdue | `positive` |
| Avoid unnecessary applications and spend responsibly | `habit`, shown to everyone |

### `POST /api/history`

No request body is needed. It copies the authenticated user's saved profile into their progress history.

If nothing changed since the latest snapshot, nothing is added and the response contains `"created": false`.

### Errors

Every error has a `message`. Validation errors can also list individual fields.

Example:

```json
{
  "message": "Some details are not valid.",
  "errors": {
    "outstandingBalance": "The balance cannot be more than your total credit limit."
  }
}
```

| Status | Meaning |
|---|---|
| 400 | The data is not valid |
| 401 | Authentication is required or the session is invalid |
| 403 | CSRF validation failed |
| 404 | Unknown route or no profile has been saved yet |
| 500 | Unexpected server error |
| 503 | MongoDB is not available |

## Database

CreditWise uses three main MongoDB collections.

### `users`

Stores registered user accounts.

| Field | Type | Rules |
|---|---|---|
| `name` | String | Required, 2–100 characters |
| `email` | String | Required, unique and stored in lowercase |
| `passwordHash` | String | Required, stores the bcrypt password hash |
| `createdAt`, `updatedAt` | Date | Added by Mongoose |

Passwords are never stored as plain text.

### `financialprofiles`

Stores each user's financial profile. Each profile is linked to its owner through `userId`.

A user can have one financial profile.

| Field | Type | Rules |
|---|---|---|
| `userId` | ObjectId | Required reference to a user |
| `creditScore` | Number | Optional. Whole number from 300 to 900 |
| `totalCreditLimit` | Number | Required. 0 or more |
| `outstandingBalance` | Number | Required. 0 or more, and not above `totalCreditLimit` |
| `activeCreditAccounts` | Number | Required. Whole number from 0 to 100 |
| `missedPayments` | Number | Required. Last 12 months, 0 to 100 |
| `paymentStatus` | String | `up-to-date`, `overdue` or `seriously-overdue` |
| `createdAt`, `updatedAt` | Date | Added by Mongoose |

### `profilesnapshots`

Stores the user's progress history.

Each snapshot is linked to its owner through `userId` and stores the financial profile values at the time the snapshot was created, along with `createdAt`.

### Credit utilization

Utilization is not stored. It is calculated as:

```text
outstandingBalance / totalCreditLimit * 100
```

The result is rounded to one decimal place and is `null` when the credit limit is 0.

## Security notes

- Passwords are hashed using bcrypt before being stored.
- JWT authentication uses HTTP-only cookies, so the token is not stored in browser local storage.
- CSRF protection validates write requests using a signed CSRF token.
- Profile, recommendation and history endpoints require authentication.
- Database queries filter financial profiles and snapshots by the authenticated user's ID.
- Keep real connection strings, JWT secrets and passwords in `.env` files only.
- Git ignores `.env` files, except `.env.example`.
- Never put a secret in a variable that starts with `VITE_`. Vite copies those values into public JavaScript files.
- If a password is ever committed, change it immediately. Deleting the file later does not remove it from Git history.

## Limitations

- Credit scores are entered by users and are not verified against an official credit bureau.
- CreditWise does not connect to CIBIL or other credit bureaus.
- Recommendations use simple, rule-based logic and are educational, not financial advice.
- The score simulator does not predict exact future credit score changes.
- There is no automated test suite in the repository yet.

## Troubleshooting

- **"Your saved details are not available right now":** The backend cannot reach MongoDB. Start MongoDB or check `MONGODB_URI`. The reason is shown in the backend terminal.
- **"MONGODB_URI is not set":** Copy `backend/.env.example` to `backend/.env`, configure the connection string and restart the backend.
- **"JWT_SECRET is required":** Add a strong `JWT_SECRET` value to `backend/.env` and restart the backend.
- **"CreditWise could not be reached":** Check that the backend is running and that `BACKEND_URL` uses the same port as `PORT`.
- **Login or registration fails:** Check the backend terminal for errors and verify that MongoDB is connected.
- **CSRF validation fails:** Refresh the application and try again. Check that cookies are enabled and that frontend and backend origins are configured correctly.
- **`EADDRINUSE`:** Another program is using the port. Change `PORT` in `backend/.env` and set `BACKEND_URL` in `frontend/.env` to match.