# Student Registration System

Monorepo for a Student Registration CRUD system built with NestJS, Next.js App Router, MongoDB, TypeScript, and Material UI.

## Apps

- `backend` - NestJS REST API
- `frontend` - Next.js frontend dashboard

## Environment

Create `backend/.env` with:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-host>/student-registration?retryWrites=true&w=majority
PORT=4000
```

Create `frontend/.env.local` with:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

## Scripts

- `yarn dev:backend`
- `yarn dev:frontend`
- `yarn dev`

## Local commands

- Backend: `yarn dev:backend` (http://localhost:4000)
- Frontend: `yarn dev:frontend` (http://localhost:3000)




## 📸 Screenshots

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Add Student

![Add Student](screenshots/add-student.png)

### Edit Student

![Edit Student](screenshots/edit-student.png)

### Delete Confirmation

![Delete Confirmation](screenshots/delete-dialog.png)

### Search Students

![Search Students](screenshots/search.png)
