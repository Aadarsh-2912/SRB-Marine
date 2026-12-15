# SRB Marine: Website and Online Aptitude Exam Portal

A full-stack web platform for **SRB Marine**, a maritime training and placement consultancy. It combines a polished marketing website (courses, services, careers at sea) with a **secure online aptitude exam** that prospective students sit as part of admissions. The React front end talks to a Node/Express API backed by PostgreSQL on NeonDB.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-3-646CFF?logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Node](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white)
![Postgres](https://img.shields.io/badge/PostgreSQL-NeonDB-4169E1?logo=postgresql&logoColor=white)

> The companion admin panel for this project lives in [SRB-Marine-Dashboard](https://github.com/Aadarsh-2912/SRB-Marine-Dashboard). It reads the same database.

---

## Table of contents

1. [Features](#features)
2. [Student journey](#student-journey)
3. [Tech stack](#tech-stack)
4. [Project structure](#project-structure)
5. [Getting started](#getting-started)
6. [Environment variables](#environment-variables)
7. [API reference](#api-reference)
8. [Database schema](#database-schema)
9. [Exam integrity measures](#exam-integrity-measures)
10. [Roadmap](#roadmap)

---

## Features

### Public website
- **Home**: hero video background, animated counters, typewriter text, scroll-triggered card animations and a services overview
- **Maritime programmes**: Open CDC (21 days), General Purpose Rating (6 months), Maritime Catering / CCMC (6 months), B.Sc. Nautical Science (3 years), Graduate Marine Engineer (4 years)
- **Services**: career at sea (main fleet, offshore, platform-rig), cruise placement, documentation support
- **Academics, About Us, Blog and Contact**: the contact form posts to the API and is stored in the database
- Responsive layout, a shared sidebar and header context, scroll-to-top, Framer Motion animation

### Online exam portal
- **Student signup and login** (name, date of birth, phone with country code)
- Auto-generated **student IDs** in the form `YYYY####` (for example `20250001`)
- **One attempt per student**, enforced server-side
- **20 multiple-choice questions in 20 minutes**, with a live countdown
- **Question navigator** (jump to answered questions), next/previous controls and **flag-for-review**
- Server-side scoring, with the percentage and answer sheet stored as JSONB
- A submission confirmation page that is protected by session guards

### Backend
- Express REST API with **Helmet** security headers, **rate limiting** (100 requests per 15 minutes per IP) and CORS locked to the front-end origin
- Tables are **created automatically** on start-up and the question bank is **seeded** from `aptitude_questions.json`
- Parameterised queries throughout (no string-built SQL)

## Student journey

```
Home ─▶ Sign up ─▶ Log in ─▶ Exam instructions ─▶ Exam (20 Q / 20 min) ─▶ Submitted
          │            │                                   │
   gets student ID   blocked if already attempted   answers scored on the server
```

Routes under `/exam-instructions`, `/exam` and `/submitted` are wrapped in a `ProtectedRoute` that checks `sessionStorage` and redirects to `/` otherwise.

## Tech stack

| Layer | Technology |
|-------|-----------|
| Front end | React 19, Vite, React Router 7, Tailwind CSS 3, Framer Motion, Lucide icons (mix of `.tsx` and `.jsx`) |
| Back end | Node.js, Express 4, `pg`, Helmet, express-rate-limit, CORS, dotenv |
| Database | PostgreSQL on **NeonDB** |

## Project structure

```
SRB-Marine/
├── backend/
│   ├── server.js               # App bootstrap, middleware, route mounting
│   ├── database.js             # Pool, schema creation, seeding, student-ID and scoring helpers
│   ├── aptitude_questions.json # 20-question aptitude bank
│   ├── routes/
│   │   ├── students.js         # signup, login, list, by id
│   │   ├── questions.js        # question bank
│   │   ├── results.js          # submit and fetch results
│   │   └── contacts.js         # contact-form submissions
│   ├── env.example
│   └── README.md
└── frontend/
    ├── src/
    │   ├── App.jsx             # Router + ProtectedRoute
    │   ├── pages/              # HomePage, AboutUs, Academics, Services, Blog, Contact,
    │   │                       # Signup, Login, ExamInst, ExamPage, Submitted
    │   ├── components/         # Header, Footer, AnimatedCard, CounterAnimation,
    │   │                       # TypewriterText, VideoBackground, ...
    │   ├── context/SidebarContext.tsx
    │   └── hooks/useScrollAnimation.ts
    └── public/                 # Images, SVGs and hero video
```

## Getting started

### Prerequisites
- Node.js 18+
- A free [NeonDB](https://neon.tech) project (or any PostgreSQL database)

### 1. Backend

```bash
git clone https://github.com/Aadarsh-2912/SRB-Marine.git
cd SRB-Marine/backend
npm install
cp env.example .env      # then edit .env
npm run dev              # nodemon; or `npm start`
```

On first boot the server connects, creates the tables and seeds the questions. Check it:

```bash
curl http://localhost:5000/health
```

### 2. Frontend

```bash
cd ../frontend
npm install
npm run dev              # http://localhost:5173
```

> The frontend currently calls `http://localhost:5000/api/...` directly. For deployment, move this base URL into a `VITE_API_URL` variable (see [Roadmap](#roadmap)).

### Hero video
Add your own background video to `frontend/public/videos/` (see the README in that folder for the expected file names and specs).

## Environment variables

`backend/.env`:

| Variable | Example | Description |
|----------|---------|-------------|
| `PORT` | `5000` | API port |
| `NODE_ENV` | `development` | Enables stack traces in error responses when `development` |
| `DATABASE_URL` | `postgresql://user:pass@host/db` | NeonDB connection string |
| `FRONTEND_URL` | `http://localhost:5173` | Allowed CORS origin |
| `JWT_SECRET`, `JWT_EXPIRES_IN` | | Reserved for future token auth |

## API reference

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Service health |
| POST | `/api/students/signup` | Register: `name`, `dateOfBirth`, `phoneNumber`, `countryCode`. Returns a student ID |
| POST | `/api/students/login` | Log in with `name`, `phoneNumber`, `countryCode`. Returns `409` with `hasAttempted: true` if the exam was already taken |
| GET | `/api/students` | List students |
| GET | `/api/students/:studentId` | One student |
| GET | `/api/questions` | Exam questions (limited to 20) |
| GET | `/api/questions/:id` | One question |
| POST | `/api/results/submit` | Submit `studentId`, `studentName`, `phoneNumber`, `dateOfBirth`, `answers`. The server scores it |
| GET | `/api/results/student/:studentId` | A student's result |
| GET | `/api/results/all` | All results |
| POST | `/api/contacts` | Contact form: `name`, `email`, `message` (min 10 chars) |
| GET | `/api/contacts` | List contact messages |

All responses use `{ success, message, data }`.

## Database schema

- **`students`**: `student_id` (unique, `YYYY####`), `name`, `date_of_birth`, `phone_number`, `country_code`, timestamps
- **`questions`**: `question`, `choice_a`...`choice_d`, `answer` (`A`-`D`, checked by constraint)
- **`exam_results`**: `student_id` (FK, cascade), `student_name`, `phone_number`, `date_of_birth`, `exam_date`, `marks_obtained`, `total_marks` (default 20), `percentage`, `answers` (JSONB)
- **`contacts`**: `name`, `email`, `message`, timestamps

To add questions, append to `aptitude_questions.json` and restart the server.

## Exam integrity measures

The exam page discourages casual cheating and accidental exits:

- Right-click, text selection and drag are disabled
- Keyboard shortcuts are intercepted
- A `beforeunload` warning is shown, the Back button is trapped, and a refresh triggers auto-submission after a warning
- Tab visibility changes are detected and the student is warned via toasts
- The countdown timer auto-submits at zero

These are deterrents and not a replacement for proctoring: client-side controls can always be bypassed by a determined user.

## Roadmap

- [ ] Read the API base URL from `VITE_API_URL` instead of hard-coding `localhost:5000`
- [ ] Authenticate admin-style endpoints (`GET /api/students`, `/api/results/all`, `/api/contacts`). These currently have no auth
- [ ] `GET /api/questions/:id` returns the correct `answer` field. Strip it (the list endpoint already omits it) or protect the route
- [ ] Add JWT sessions for students (the env vars are already reserved)
- [ ] Randomise question order per student and draw from a larger bank
- [ ] Add automated tests and CI
- [ ] Trim the repository: `frontend/public/Screenshots` holds hundreds of image files that bloat clones

## License

MIT
