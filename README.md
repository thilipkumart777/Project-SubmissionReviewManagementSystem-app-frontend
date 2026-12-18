# Submission Review Management System — Frontend

React (Vite) frontend for the FSD-11 Submission Review Management System. It connects to the Spring Boot + MongoDB backend and provides role-based experiences for Contributors and Reviewers.

## Live Deployment

- **Frontend (Vercel):** https://project-submission-review-managemen-nine.vercel.app
- **Backend API (Render):** [https://project-submissionreviewmanagementsystem.onrender.com/swagger-ui/index.html#/](https://project-submissionreviewmanagementsystem.onrender.com/swagger-ui/index.html#/)

## Application Pages

| Route | Role | Description |
| :--- | :--- | :--- |
| `/login` | Public | Sign in and receive an authentication token. |
| `/register` | Public | Register as a Contributor or Reviewer. |
| `/contributor` | `CONTRIBUTOR` | Create submissions, view personal submissions and their status, and resubmit rejected entries (maximum 2 resubmissions). |
| `/reviewer` | `REVIEWER` | View submissions from contributors and approve or reject them with review comments. |

Role-based routing prevents a Contributor from accessing the Reviewer page and vice versa.

## Backend API Endpoints

The frontend uses the backend REST API. The following endpoints define the authentication and submission workflows.

### Authentication

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new `CONTRIBUTOR` or `REVIEWER`. |
| `POST` | `/api/auth/login` | Public | Authenticate a user and receive a JWT token. |

### Submissions

| Method | Endpoint | Access / Role | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/submissions` | `CONTRIBUTOR` | Create a new submission with `PENDING` status. |
| `GET` | `/api/submissions/my` | `CONTRIBUTOR` | Retrieve submissions belonging to the logged-in Contributor. |
| `PUT` | `/api/submissions/{id}/resubmit` | `CONTRIBUTOR` | Resubmit a rejected submission (maximum 2 resubmissions). |
| `GET` | `/api/submissions` | `REVIEWER` | Retrieve all submissions across contributors. |
| `GET` | `/api/submissions/{id}` | Authenticated (`CONTRIBUTOR` / `REVIEWER`) | Retrieve a submission by its MongoDB ID. |
| `PATCH` | `/api/submissions/{id}/review` | `REVIEWER` | Approve or reject a submission and optionally add a reviewer comment. |

### API Documentation

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/swagger-ui.html` | Public | Interactive Swagger UI documentation. |
| `GET` | `/v3/api-docs` | Public | OpenAPI 3.0 JSON specification. |

## Authentication

The login and registration endpoints return a JWT token. Protected API requests must include that token in the HTTP Authorization header:

```http
Authorization: Bearer <your_jwt_token>
```

The backend enforces role-based access for Contributor and Reviewer operations.

## Tech Stack

- React
- Vite
- JavaScript
- REST API integration with the Spring Boot backend
- JWT-based authentication and role-based routing

## Run Locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file based on `.env.example` and configure the backend URL:

   ```env
   VITE_API_URL=https://project-submissionreviewmanagementsystem.onrender.com
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open http://localhost:5173 in your browser.

## Build

Create a production build:

```bash
npm run build
```

The generated production files are placed in the `dist` directory. The frontend is deployed on Vercel, with `VITE_API_URL` configured to point to the deployed backend.
