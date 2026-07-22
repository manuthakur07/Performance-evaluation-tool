# Performance Evaluation Tool

## Tech Stack

- React (Vite)
- Tailwind CSS
- Node.js
- Express.js
- Prisma ORM
- PostgreSQL (Neon)
- JWT Authentication

## Features

- HR Dashboard
- Manager Dashboard
- Employee Dashboard
- Monthly Feedback Cycle
- Feedback Submission
- Feedback History
- Role-Based Authentication

## Setup

### Backend

```bash
cd server
npm install
npx prisma migrate dev
npm run seed
npm run dev
```

### Frontend

```bash
cd client
npm install
npm run dev
```

## Login Credentials

### HR

Email: kavita@sowaka.com

Password: 123456

### Managers

- priya@sowaka.com
- rohan@ashoka.com
- ankit@brightpath.com

Password: 123456

## Assumptions

- Each employee belongs to one company.
- Each employee reports to one manager.
- HR creates and manages feedback cycles.
- Managers submit one feedback per employee per cycle.
- Employees can view only their own feedback.