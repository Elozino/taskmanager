# StellarOps

Mission control for your team's work — a full-stack task management platform with role-based dashboards, team collaboration, and Excel report exports.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-Express%205-339933?logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb)
![Vitest](https://img.shields.io/badge/Vitest-4.1-6E9F18?logo=vitest)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.0-06B6D4?logo=tailwindcss)

---

## Screenshots

| Login | Dashboard |
|---|---|
| ![Login](docs/screenshots/login.png) | ![Dashboard](docs/screenshots/dashboard.png) |

| Create Task | Manage Tasks |
|---|---|
| ![Create Task](docs/screenshots/create-task.png) | ![Manage Tasks](docs/screenshots/manage-tasks.png) |

| Team Members |
|---|
| ![Team Members](docs/screenshots/team-members.png) |

---

## Project Snapshot

```
taskmanager/
├── frontend/                          # React SPA (Vite + TypeScript)
│   ├── src/
│   │   ├── __tests__/                 # Vitest + React Testing Library tests
│   │   ├── components/
│   │   │   ├── avatar/                # AvatarGroup
│   │   │   ├── cards/                 # InfoCard, TaskCard, UserCard
│   │   │   ├── charts/                # BarChart, PieChart (Recharts)
│   │   │   ├── inputs/                # AttachmentsInput, SelectUsers, TodoListInput
│   │   │   ├── layouts/               # AuthLayout, DashboardLayout, DeleteAlert, Progress
│   │   │   ├── menubars/              # Navbar, SideMenu
│   │   │   ├── modals/                # Modal
│   │   │   ├── tables/                # TaskListTable
│   │   │   ├── tabs/                  # TaskStatusTabs
│   │   │   └── ui/                    # ImageSelector, Input, SelectDropDown
│   │   ├── config/                    # axios, storage, tanstack-query, toast
│   │   ├── context/                   # AuthContext (provider + hook)
│   │   ├── data/                      # STATUS_DATA, PRIORITY_DATA, SIDE_MENU_DATA
│   │   ├── pages/
│   │   │   ├── admin/                 # Dashboard, ManageTasks, CreateTask, ManageUsers
│   │   │   ├── auth/                  # Login, SignUp
│   │   │   └── user/                  # UserDashboard, MyTasks, ViewTaskDetails
│   │   ├── routes/                    # PrivateRoutes (role-based)
│   │   ├── service/
│   │   │   ├── endpoints.ts           # API_BASE_URL, ENDPOINTS, TANSTACK_KEYS
│   │   │   └── hooks/                 # auth.service, task.service, user.service, report.service
│   │   ├── types/                     # Shared types and enums
│   │   └── utils/                     # helper.ts, uploadImage.ts
│   └── vitest.config.ts
│
├── backend/                           # Express + MongoDB API
│   └── src/
│       ├── __tests__/                 # Vitest + Supertest + mongodb-memory-server tests
│       ├── config/                    # db.ts, cloudinary.ts
│       ├── controllers/               # auth, task, user, report controllers
│       ├── middlewares/               # auth.middleware (JWT + role check), upload.middleware (multer)
│       ├── models/                    # user.model, task.model (Mongoose schemas)
│       ├── routes/                    # auth, task, user, report routes
│       ├── types/                     # jwt.types, user.types
│       └── index.ts                   # Express server entry point
│   └── vitest.config.ts
```

---

## Features

### Admin
- **Dashboard** — Task stats (pending, in-progress, completed, overdue), bar chart (priority), pie chart (status), recent tasks table
- **Manage Tasks** — Filterable task list with status tabs (All, Pending, In Progress, Completed)
- **Create / Edit Tasks** — Assign users, set priority/due date, add attachments, build a todo checklist
- **Team Members** — View all members with their task counts per status
- **Reports** — Export tasks and users to `.xlsx` files

### Team Member
- **Dashboard** — Personal task stats with charts
- **My Tasks** — Filterable list of assigned tasks
- **Task Details** — Interactive todo checklist with real-time progress tracking

### Auth
- JWT-based login / signup (30-day token expiry)
- Admin registration via 6-digit invite token
- Cloudinary-backed profile image upload

### Cross-cutting
- Role-based route protection
- TanStack Query for server-state caching + invalidation
- React Hook Form for validation
- react-hot-toast for notifications
- Responsive Tailwind CSS styling

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript, Vite 6, Tailwind CSS 4, Recharts, react-hook-form, react-hot-toast, TanStack Query 5, react-router-dom 7 |
| Backend | Express 5, TypeScript, Mongoose 8, bcryptjs, jsonwebtoken, multer, Cloudinary upload API, exceljs |
| Database | MongoDB |
| Testing | Vitest, @testing-library/react, @testing-library/jest-dom, @testing-library/user-event, msw, jsdom (frontend) / Supertest, mongodb-memory-server (backend) |

---

## Getting Started

### Prerequisites

- Node.js >= 18
- MongoDB (local or Atlas)

### 1. Clone the repo

```bash
git clone https://github.com/Elozino/taskmanager.git
cd taskmanager
```

> Repo folder is `taskmanager` for historical reasons — the product is StellarOps.

### 2. Install dependencies

```bash
cd frontend && pnpm install
cd ../backend && pnpm install
```

### 3. Configure environment

Create `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Create `backend/.env`:

```env
MONGO_URI=mongodb://localhost:27017/stellarops
JWT_SECRET=your-secret-key
ADMIN_INVITE_TOKEN=123456
PORT=5000
CLIENT_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
CLOUDINARY_FOLDER=stellarops/profiles
```

### 4. Start development servers

```bash
# Terminal 1 — Backend
cd backend && pnpm dev

# Terminal 2 — Frontend
cd frontend && pnpm dev
```

The frontend runs on `http://localhost:5173` and connects to the backend at `http://localhost:5000/api`.

### 5. Run tests

```bash
# Frontend (65 tests)
cd frontend && pnpm test

# Backend (37 tests)
cd backend && pnpm test
```

---

## Deployment

This repo is configured for frontend deployment on either **Vercel** or **Netlify**. The Express API can be deployed separately as a Node service; it also includes a backend-specific Vercel config if you want to host the API on Vercel too.

### Required Environment Variables

Frontend:

```env
VITE_API_BASE_URL=https://your-api-domain.com/api
```

Backend:

```env
MONGO_URI=mongodb+srv://...
JWT_SECRET=replace-with-a-long-random-secret
ADMIN_INVITE_TOKEN=123456
CLIENT_URL=https://your-frontend-domain.com
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
CLOUDINARY_FOLDER=stellarops/profiles
```

### Deploy Frontend to Vercel

Use the repo root as the Vercel project root. The root `vercel.json` is already configured to:

- install dependencies in `frontend`
- run `pnpm build`
- publish `frontend/dist`
- rewrite SPA routes to `index.html`

Set `VITE_API_BASE_URL` in Vercel Project Settings.

### Deploy Frontend to Netlify

Use the repo root. The root `netlify.toml` is configured with:

- base: `frontend`
- build command: `pnpm build`
- publish directory: `frontend/dist`
- SPA fallback redirects

Set `VITE_API_BASE_URL` in Netlify Site Settings.

### Deploy Backend to Vercel

Create a separate Vercel project for the `backend` folder or set the Vercel Root Directory to `backend`. The `backend/vercel.json` config routes all API requests to the Express app.

Set `MONGO_URI`, `JWT_SECRET`, `ADMIN_INVITE_TOKEN`, `CLIENT_URL`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, and optionally `CLOUDINARY_FOLDER` in the backend Vercel project.

### Important Upload Note

Profile uploads are sent from the browser to the backend, then uploaded to Cloudinary with a signed server-side request. The frontend still receives an `imageUrl` and does not need Cloudinary secrets.

---

## API Routes

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register user |
| POST | `/api/auth/login` | Public | Login |
| GET | `/api/auth/profile` | Protected | Get profile |
| PUT | `/api/auth/profile` | Protected | Update profile |
| POST | `/api/auth/upload-image` | Public | Upload avatar |
| GET | `/api/tasks/dashboard-data` | Protected | Admin dashboard stats |
| GET | `/api/tasks/user-dashboard-data` | Protected | User dashboard stats |
| GET | `/api/tasks` | Protected | List tasks |
| POST | `/api/tasks` | Admin | Create task |
| GET | `/api/tasks/:id` | Protected | Get task |
| PUT | `/api/tasks/:id` | Protected | Update task |
| DELETE | `/api/tasks/:id` | Admin | Delete task |
| PUT | `/api/tasks/:id/status` | Protected | Update status |
| PUT | `/api/tasks/:id/todo` | Protected | Update checklist |
| GET | `/api/users` | Admin | List members |
| GET | `/api/users/:id` | Protected | Get user |
| PATCH | `/api/users/:id/role` | Admin | Grant or remove admin access |
| DELETE | `/api/users/:id` | Admin | Delete user |
| GET | `/api/report/export/tasks` | Admin | Export tasks .xlsx |
| GET | `/api/report/export/users` | Admin | Export users .xlsx |

---

## Data Models

### User

| Field | Type | Notes |
|---|---|---|
| name | String | Required |
| email | String | Required, unique |
| password | String | bcrypt hashed |
| profileImageUrl | String | nullable |
| role | String | `"admin"` or `"member"` |

### Task

| Field | Type | Notes |
|---|---|---|
| title | String | Required |
| description | String | Required |
| todoChecklist | `[{ text, completed }]` | Auto-calculates progress |
| priority | String | `"Low"`, `"Medium"`, `"High"` |
| status | String | `"Pending"`, `"In Progress"`, `"Completed"` |
| dueDate | Date | nullable |
| assignedTo | User[] | References |
| createdBy | User | Reference |
| attachments | String[] | URLs |
| progress | Number | 0–100, auto-computed |
