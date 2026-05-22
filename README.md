# CyberSecure Portfolio Platform

A modern full-stack portfolio and admin platform built for a Cybersecurity Analyst, Ethical Hacker, and Full Stack Developer.

## Stack

- Frontend: Next.js, React, TypeScript, Tailwind CSS, Framer Motion
- Backend: Node.js, Express, TypeScript, MongoDB, JWT, bcrypt
- Deployment: Docker, Docker Compose, CI/CD workflow

## Features

- Landing page with hero, skills, projects, private work, blog, certifications, resume, contact
- Admin dashboard with authentication, CMS, analytics, security monitoring, audit logs
- Secure API architecture with rate limiting, secure headers, CSRF protection, validation
- Markdown blog editor, project manager, contact message handling

## Getting Started

1. Copy environment variables from `.env.example` to `.env`
2. Run `docker compose up --build`
3. Visit frontend at `http://localhost:3000`
4. Visit backend API at `http://localhost:4000`

## Directory Structure

- `frontend/` — Next.js app
- `backend/` — Express API
- `docker-compose.yml` — local development and production container orchestration

## CI/CD

A GitHub Actions workflow is included at `.github/workflows/ci.yml`.

## Render Deployment

This repository includes `render.yaml` for deploying both services on Render.

Frontend service:
- root: `frontend`
- build: `npm install && npm run build`
- start: `npm run start`
- env: `NEXT_PUBLIC_API_URL` should point to your backend service URL (for example `https://cybersecure-portfolio-backend.onrender.com/api`).

Backend service:
- root: `backend`
- build: `npm install`
- start: `npm start`
- env: `PORT=10000`
- env: `CLIENT_URL` should point to your rendered frontend URL.
- set secret env vars in Render: `MONGO_URI`, `JWT_SECRET`, `JWT_REFRESH_SECRET`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM`.

### Publish on Render

1. Push this repository to GitHub.
2. In Render, create a new service by connecting your GitHub repo.
3. Render will detect `render.yaml` and provision both services.
4. Add the secret environment variables in Render dashboard.
5. Deploy both services and confirm the frontend can call the backend API.
