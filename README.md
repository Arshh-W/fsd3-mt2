Live URL: https://campuseventsmt2.netlify.app/
backend: https://capmusevents.onrender.com/api/health



# Campus Event Registration System

A simple full-stack app to manage campus events and register students. Built for the Full Stack Development MT2 practical using React, Vite, Express, MongoDB, and Mongoose.

## Features

- Add, view, and delete campus events.
- Register a student for an available event.
- View registrations together with event details.
- Dashboard totals and upcoming events.
- Required fields, valid event selection, and duplicate-per-event registration checks.

## Project structure

```text
frontend/  React and Vite application
backend/   Express REST API and Mongoose models
```

## Requirements

- Node.js 20.19 or newer (required by the current Mongoose release)
- MongoDB running locally, or a MongoDB Atlas connection string

## Run locally

1. Start MongoDB. The default database name is `CampusEventDB`.
2. In `backend/`, copy `.env.example` to `.env`, set `MONGODB_URI` if needed, then run:

   ```sh
   npm install
   npm run dev
   ```

3. In a second terminal, in `frontend/`, copy `.env.example` to `.env` if needed, then run:

   ```sh
   npm install
   npm run dev
   ```

4. Open the Vite URL shown in the terminal (usually `http://localhost:5173`). Vite proxies `/api` requests to the backend at `http://localhost:5000`.

The backend can also be started with `npm start`. The frontend production bundle is created with `npm run build`.

## Environment variables

Backend (`backend/.env`):

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/CampusEventDB
```

Frontend (`frontend/.env`):

```env
VITE_API_URL=/api
```

For separate deployments, set `VITE_API_URL` to the deployed backend origin followed by `/api`, and configure the backend CORS policy for the deployed frontend origin.

## REST API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/events` | List events |
| POST | `/api/events` | Create an event |
| DELETE | `/api/events/:id` | Delete an event and its registrations |
| GET | `/api/registrations` | List registrations with event details |
| POST | `/api/registrations` | Register a student for an event |
| GET | `/api/health` | Check API status |

Mongoose schemas use timestamps. Add your name and roll number by replacing `Student Name · Roll No.` in the shared frontend footer before submission.
