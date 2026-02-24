# Student Management System

A full-stack CRUD application for managing student records built with the MERN stack (MongoDB, Express, React, Node.js) and styled with Tailwind CSS.

## Features

- **Dashboard** — Overview with summary statistics (total students, department breakdown, average GPA)
- **Student CRUD** — Create, read, update, and delete student records
- **Course Management** — Manage courses and link them to students
- **Search & Filter** — Search students by name/email, filter by department and status
- **Pagination** — Server-side pagination for efficient data handling
- **Responsive Design** — Mobile-friendly UI with Tailwind CSS

## Tech Stack

| Layer       | Technology                        |
| ----------- | --------------------------------- |
| Frontend    | React 18 (Vite), Tailwind CSS    |
| Backend     | Node.js, Express.js              |
| Database    | MongoDB, Mongoose ODM            |
| HTTP Client | Axios                            |
| Routing     | React Router v6                  |

## Project Structure

```
├── client/          # React frontend (Vite)
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Page-level components
│   │   └── services/     # API service layer
│   └── ...
├── server/          # Express backend
│   ├── config/      # Database configuration
│   ├── controllers/ # Route handlers
│   ├── middleware/   # Error handling
│   ├── models/      # Mongoose schemas
│   ├── routes/      # API routes
│   └── seed.js      # Sample data seeder
└── README.md
```

## Prerequisites

- **Node.js** >= 18
- **MongoDB** running locally on port 27017 (or a MongoDB Atlas connection string)

## Getting Started

### 1. Clone the repository

```bash
git clone <repo-url>
cd "Student Management System"
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file (or use the default):

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/student_management
```

Seed the database with sample data:

```bash
npm run seed
```

Start the server:

```bash
npm run dev
```

### 3. Set up the frontend

```bash
cd client
npm install
npm run dev
```

The app will be available at **http://localhost:5173** and the API at **http://localhost:5000**.

## API Endpoints

### Students `/api/students`

| Method | Endpoint         | Description                     |
| ------ | ---------------- | ------------------------------- |
| GET    | `/`              | List students (search, filter, paginate) |
| GET    | `/stats/summary` | Dashboard statistics            |
| GET    | `/:id`           | Get student by ID               |
| POST   | `/`              | Create a new student            |
| PUT    | `/:id`           | Update a student                |
| DELETE | `/:id`           | Delete a student                |

### Courses `/api/courses`

| Method | Endpoint | Description          |
| ------ | -------- | -------------------- |
| GET    | `/`      | List all courses     |
| POST   | `/`      | Create a new course  |
| PUT    | `/:id`   | Update a course      |
| DELETE | `/:id`   | Delete a course      |

## License

MIT
