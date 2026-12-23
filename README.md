# CreditWise

A full-stack web app that helps people understand their credit health and learn how to improve it.

You enter your credit limit, balance and payment details. CreditWise calculates your credit utilization,
explains what to work on and why, and keeps a history of your changes.

> **Educational use only.** CreditWise does not calculate or provide an official CIBIL or credit
> bureau score, and it does not promise score increases.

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

| Page              | Address            | What it does                                                          |
| ----------------- | ------------------ | --------------------------------------------------------------------- |
| Dashboard         | `/`                | Shows score, utilization, payments, progress and the top advice       |
| Financial Profile | `/profile`         | Saves your details, with checks in both the form and the API          |
| Recommendations   | `/recommendations` | Lists advice from visible rules, with the reason for each item        |
| Score Simulator   | `/simulator`       | Shows whether a change usually helps or hurts, without inventing points |
| Progress Tracker  | `/progress`        | Charts your score and utilization each time you save a change         |

- **Your own data.** Scores are typed in by the user. CreditWise does not check them or fetch bureau data.
- **Clear sample data.** Before a profile exists, only the Progress Tracker and the simulator's balance
  example use made-up numbers, and both are labelled as sample data.
- **Clear errors.** If the backend or database is down, pages show an error and never sample data.
- **Mobile layout.** Small screens get a bottom navigation bar.

## Screenshots

_Screenshots will be added here._

| Page              | File to add                                 |
| ----------------- | ------------------------------------------- |
| Dashboard         | `docs/screenshots/dashboard.png`            |
| Financial Profile | `docs/screenshots/financial-profile.png`    |
| Recommendations   | `docs/screenshots/recommendations.png`      |
| Score Simulator   | `docs/screenshots/score-simulator.png`      |
| Progress Tracker  | `docs/screenshots/progress-tracker.png`     |
| Mobile view       | `docs/screenshots/mobile.png`               |

<!--
After adding the files, replace the note and table above with these lines:

![Dashboard](docs/screenshots/dashboard.png)
![Financial Profile](docs/screenshots/financial-profile.png)
![Recommendations](docs/screenshots/recommendations.png)
![Score Simulator](docs/screenshots/score-simulator.png)
![Progress Tracker](docs/screenshots/progress-tracker.png)
![Mobile view](docs/screenshots/mobile.png)
-->

## Technologies

| Part     | Technology                                                                       |
| -------- | -------------------------------------------------------------------------------- |
| Frontend | React 19, Vite 8, React Router 7, Axios, Recharts, Lucide icons, plain CSS       |
| Backend  | Node.js, Express 5, CORS, dotenv                                                 |
| Database | MongoDB with Mongoose 9                                                          |
| Quality  | ESLint 10 in both apps                                                           |

Everything is written in JavaScript.

## Architecture

```
Browser
  React pages  ->  services/ (Axios)
                       |
                       |  /api requests, JSON
                       v
Express API (backend)
  routes/  ->  middleware/  ->  controllers/  ->  models/ (Mongoose)  ->  MongoDB
                                     |
                                     +->  services/ (recommendation rules)
```

1. A page asks a function in `frontend/src/services/` for data.
2. Axios sends the request to `/api`. During local development, Vite forwards it to the backend.
3. Express checks that the database is connected, then a controller handles the request.
4. Mongoose validates and saves the data. Recommendations are built from the saved profile.

When a profile is saved, the frontend sends two requests: one saves the profile, and the next adds a
snapshot to the history.

### Folder structure

```
CreditWise/
├── backend/
│   ├── config/           Database connection
│   ├── controllers/      Request handling
│   ├── middleware/       Database check and error handling
│   ├── models/           Mongoose models and validation
│   ├── routes/           API routes
│   ├── services/         Recommendation rules
│   ├── utils/            Utilization calculation, running saves one at a time
│   ├── .env.example
│   ├── eslint.config.js
│   ├── package.json
│   └── server.js         Starts the API
├── frontend/
│   ├── public/           Favicon
│   ├── src/
│   │   ├── components/   Reusable UI pieces, grouped by feature
│   │   ├── data/         Sample data
│   │   ├── hooks/        Shared React hook for loading data
│   │   ├── pages/        One file per page
│   │   ├── services/     API requests (Axios)
│   │   ├── styles/       CSS for each area
│   │   ├── utils/        Calculations, simulator rules, validation, formatting
│   │   ├── App.jsx       Page routes
│   │   ├── index.css     Colours and base styles
│   │   └── main.jsx      Starts React
│   ├── .env.example
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   └── vite.config.js    Dev server and API proxy
├── docs/screenshots/     Images for this README
├── .gitignore
└── README.md
```

## Run it locally

### What you need

- [Node.js](https://nodejs.org/) 20.19 or newer in the 20.x line, 22.13 or newer in the 22.x line, or 24 or
  newer
- MongoDB, either [installed locally](https://www.mongodb.com/docs/manual/installation/) or a free
  [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

### 1. Get the code

```bash
git clone https://github.com/<your-username>/CreditWise.git
cd CreditWise
```

### 2. Start the backend

Start MongoDB first if it is installed on your computer. Then run:

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

In Windows Command Prompt, use `copy .env.example .env` instead of `cp`.

The example values work with a local MongoDB. For Atlas, set `MONGODB_URI` in `backend/.env` to your own
connection string before `npm run dev`.

You should see:

```
Server running at http://localhost:5001
MongoDB connected
```

### 3. Start the frontend

Leave the backend running. Open a second terminal in the `CreditWise` folder and run:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. The footer should say **CreditWise is connected.** Then select
**Create your profile** and enter your details.

### Try the production build

With the backend still running, stop the frontend dev server and run:

```bash
npm run build
npm run preview
```

Open http://localhost:4173. This is only a local check of the build, not a way to host the app.

### Start again without a profile

This permanently deletes the saved profile and history from a local database:

```bash
mongosh creditwise --eval "db.dropDatabase()"
```

## Environment variables

Restart the server after changing a `.env` file.

**`backend/.env`**

| Variable      | Purpose                                      | Value in `.env.example`                |
| ------------- | -------------------------------------------- | -------------------------------------- |
| `PORT`        | Port the API runs on                         | `5001`                                 |
| `MONGODB_URI` | MongoDB connection string. Required          | `mongodb://127.0.0.1:27017/creditwise` |
| `CLIENT_URL`  | Frontend address allowed by CORS             | `http://localhost:5173`                |

**`frontend/.env`** (optional, the defaults work locally)

| Variable            | Purpose                                      | Default                 |
| ------------------- | -------------------------------------------- | ----------------------- |
| `BACKEND_URL`       | Where the Vite server forwards `/api`        | `http://localhost:5001` |
| `VITE_API_BASE_URL` | Base URL used by Axios                       | `/api`                  |

The `/api` forwarding only works with `npm run dev` and `npm run preview`. If the two apps are hosted at
different addresses, set `VITE_API_BASE_URL` before building the frontend, and `CLIENT_URL` in the backend.

## Scripts

| Folder     | Command           | What it does                              |
| ---------- | ----------------- | ----------------------------------------- |
| `backend`  | `npm run dev`     | Runs the API and restarts on file changes |
| `backend`  | `npm start`       | Runs the API without watching             |
| `backend`  | `npm run lint`    | Checks the code with ESLint               |
| `frontend` | `npm run dev`     | Runs the Vite dev server                  |
| `frontend` | `npm run build`   | Creates a production build in `dist/`     |
| `frontend` | `npm run preview` | Serves the production build locally       |
| `frontend` | `npm run lint`    | Checks the code with ESLint               |

The backend runs directly on Node.js, so it has no build step.

## API endpoints

The local base URL is `http://localhost:5001`. All requests and responses use JSON.

| Method | Path                   | What it does                                          | Success    |
| ------ | ---------------------- | ----------------------------------------------------- | ---------- |
| GET    | `/api/health`          | Reports whether the API and database are up           | 200        |
| GET    | `/api/profile`         | Returns the saved profile, or `null` if there is none | 200        |
| PUT    | `/api/profile`         | Creates the profile (201) or replaces its values (200) | 201 or 200 |
| GET    | `/api/recommendations` | Builds recommendations from the saved profile         | 200        |
| GET    | `/api/history`         | Returns all snapshots, oldest first                   | 200        |
| POST   | `/api/history`         | Adds a snapshot (201), or nothing if unchanged (200)  | 201 or 200 |

### `GET /api/health`

```json
{
  "status": "ok",
  "message": "CreditWise API is running",
  "database": "connected",
  "timestamp": "2026-12-23T10:00:00.000Z"
}
```

This always returns 200 while the API is running. `database` is `connected` or `disconnected`.

### `PUT /api/profile`

Send all fields. Only `creditScore` is optional.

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

The response is `{ "profile": { ... } }` with the same fields plus `creditUtilization`, `createdAt` and
`updatedAt`. `GET /api/profile` returns the same shape.

### `GET /api/recommendations`

One item from the response for the profile above:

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

The full response is `{ "recommendations": [ ... ] }`. The rules are in
`backend/services/recommendationService.js`:

| Rule                                              | Priority                      |
| ------------------------------------------------- | ----------------------------- |
| A payment is overdue now                          | `high`                        |
| 1 or more missed payments in 12 months            | `high`                        |
| Utilization above 30%                             | `medium`, or `high` above 50% |
| No missed payments and nothing overdue            | `positive`                    |
| Avoid unnecessary applications, spend responsibly | `habit`, shown to everyone    |

### `POST /api/history`

No body is needed. It copies the saved profile from the database. If nothing changed since the latest
snapshot, nothing is added and the response has `"created": false`.

### Errors

Every error has a `message`. Validation errors also list each field:

```json
{
  "message": "Some details are not valid.",
  "errors": { "outstandingBalance": "The balance cannot be more than your total credit limit." }
}
```

| Status | Meaning                                           |
| ------ | ------------------------------------------------- |
| 400    | The data is not valid                             |
| 404    | Unknown address, or no profile has been saved yet |
| 500    | Unexpected server error                           |
| 503    | MongoDB is not available                          |

## Database

**`financialprofiles`** holds one document, with the fixed `_id` `demo-user`.

| Field                    | Type   | Rules                                                                |
| ------------------------ | ------ | -------------------------------------------------------------------- |
| `creditScore`            | Number | Optional. Whole number from 300 to 900                               |
| `totalCreditLimit`       | Number | Required. 0 or more                                                  |
| `outstandingBalance`     | Number | Required. 0 or more, and not above `totalCreditLimit`                |
| `activeCreditAccounts`   | Number | Required. Whole number from 0 to 100, at least 1 if there is a limit |
| `missedPayments`         | Number | Required. Last 12 months, 0 to 100, at least 1 if overdue            |
| `paymentStatus`          | String | `up-to-date`, `overdue` or `seriously-overdue`                       |
| `createdAt`, `updatedAt` | Date   | Added by Mongoose                                                    |

**`profilesnapshots`** holds the history: the same six values plus `createdAt`.

Utilization is not stored. It is calculated as `outstandingBalance / totalCreditLimit * 100`, rounded to
one decimal place, and is `null` when the limit is 0.

## Security notes

- Keep real connection strings and passwords in `.env` only. Git ignores `.env` files, except
  `.env.example`.
- Never put a secret in a variable that starts with `VITE_`. Vite copies those values into the public
  JavaScript files.
- If a password is ever committed, change it straight away. Deleting the file later does not remove it from
  the Git history.

## Limitations

- **There is no login.** The app has one demo user, so anyone who can open it can see and change the saved
  profile. Do not enter real financial details in a publicly hosted copy.
- The advice comes from simple general rules and is not financial advice.
- There is no automated test suite in the repository yet.

## Troubleshooting

- **"Your saved details are not available right now":** the backend cannot reach MongoDB. Start MongoDB, or
  check `MONGODB_URI`. The reason is shown in the backend terminal. The backend tries again every few
  seconds, so it does not need a restart.
- **"MONGODB_URI is not set" in the terminal:** copy `backend/.env.example` to `backend/.env`, then restart
  the backend.
- **"CreditWise could not be reached":** check that the backend is running and that `BACKEND_URL` uses the
  same port as `PORT`.
- **`EADDRINUSE`:** another program is using the port. Change `PORT` in `backend/.env` and set `BACKEND_URL`
  in `frontend/.env` to match.
