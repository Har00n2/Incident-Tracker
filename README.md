# Incident & Alert Triage Tracker (MERN Stack)

A full-stack operational and security incident triage dashboard built with **MongoDB, Express.js, React.js, and Node.js (MERN)**. The application helps analysts and engineers log, prioritize, search, filter, update, and resolve incidents in real time.

---

## Features & Functionality

- **Incident Logging:** Create new incidents with Title, Severity (`Low`, `Medium`, `High`, `Critical`), and Description, backed by both client-side and Mongoose schema validation.
- **Live Summary Metrics:** Displays real-time counts of incidents by status and priority (`Total`, `Open`, `In Progress`, `Resolved`, `Critical`) so analysts can assess workload at a glance.
- **Multi-Dimensional Filtering & Keyword Search:**
  - Server-side filtering by **Status** (`All`, `Open`, `In Progress`, `Resolved`) and **Severity** (`All`, `Low`, `Medium`, `High`, `Critical`).
  - Real-time, case-insensitive **Keyword Title Search** on the frontend without extra API round-trips.
- **Status Lifecycle Management:** Update incident status directly from each card (`PATCH /api/incidents/:id`) with immediate UI state synchronization.
- **Incident Deletion:** Remove resolved or duplicate entries (`DELETE /api/incidents/:id`) with database confirmation.
- **REST API Validation & Error Handling:** Returns structured HTTP status codes (`200`, `201`, `400`, `404`, `500`) for missing fields, invalid enums, and malformed or non-existent MongoDB ObjectIds.

---

## Tech Stack

- **Frontend:** React.js (Vite), Axios, CSS3
- **Backend:** Node.js, Express.js, CORS, Dotenv
- **Database:** MongoDB Atlas with Mongoose ODM
- **AI Development Assistant:** Code0 VS Code Extension (`frigga.code0`)
- **API Testing:** REST Client (`test.http`) & `curl`

---

## Application Architecture & Data Flow

```text
Incident-Tracker/
├── Backend/
│   ├── models/
│   │   └── Incident.js          # Mongoose schema & field validation rules
│   ├── routes/
│   │   └── incidentRoutes.js    # RESTful CRUD endpoints & error handling
│   ├── server.js                # Express app entry point & MongoDB connection
│   ├── test.http                # HTTP API test suite (200, 201, 400, 404 cases)
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/          # Modular UI components (Form, List, Summary)
    │   ├── App.jsx              # Main state management, API integration & search
    │   ├── App.css              # Dashboard layout & badge styling
    │   └── main.jsx
    └── package.json
```

**Request-Response Flow:**
1. **React UI** captures user interactions (form submission, filter change, keyword search, status update, delete) and dispatches HTTP requests via `axios`.
2. **Node.js & Express** route incoming requests to `incidentRoutes.js`, validating payloads and IDs before querying the database.
3. **Mongoose & MongoDB** execute CRUD operations against the `incidents` collection and return structured documents or validation errors.
4. **React State (`useState` / `useEffect`)** updates cleanly upon receiving JSON responses without full page reloads.

---

## Setup & Installation Instructions

### Prerequisites
- Node.js (v18+ recommended) [24.19.0 used in this project]
- MongoDB Atlas account (or local MongoDB instance)

### 1. Clone the Repository
```bash
git clone [https://github.com/Har00n2/Incident-Tracker.git](https://github.com/Har00n2/Incident-Tracker.git)
cd Incident-Tracker
```

### 2. Backend Setup
```bash
cd Backend
npm install
```
Create a `.env` file inside `Backend/` and add your MongoDB connection string:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string_here
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

---

## Instructions to Run the Application

Open two terminal windows:

**Terminal 1 — Start Backend API (`http://localhost:5000`):**
```bash
cd Backend
npx nodemon server.js
```

**Terminal 2 — Start React Frontend (`http://localhost:5173`):**
```bash
cd frontend
npm run dev
```

Open `http://localhost:5173` in your browser to use the application.

---

## Screenshots & Demonstration

<img width="1917" height="971" alt="Screenshot 2026-12-12 154939" src="https://github.com/user-attachments/assets/597f5b31-6d3a-499b-b481-04dde6548159" />

<img width="1917" height="978" alt="Screenshot 2026-12-12 155230" src="https://github.com/user-attachments/assets/14ba02e9-58de-4606-97ce-add8bda2b7b1" />

---

## AI Development Experience (Code0)

During development, the **Code0 VS Code Extension** was used to plan, implement, and verify iterative features while keeping commits modular and readable.

### Documented Code0 Activities

1. **Keyword Title Search Implementation (`frontend/src/App.jsx`)**
   - **How Code0 Helped:** Generated a structured plan to add controlled search state and a keyword input inside the existing filter bar, performing case-insensitive substring matching on the loaded incidents array.
   - **Independent Verification:** Tested mixed-case and partial queries (e.g., `"ddos"` matching `"DDOS"`), confirmed compatibility with the Status and Severity dropdowns, and ran `npm run lint` and `npm run build`.
   - **Outcome:** Instant client-side title search with zero extra backend API overhead.

2. **Incident Summary Metrics Component (`frontend/src/components/`)**
   - **How Code0 Helped:** Planned and scaffolded a summary metrics bar calculating total, open, in-progress, and critical incident counts dynamically from application state.
   - **Independent Verification:** Created, updated, and deleted test incidents in the UI to verify that all counters updated accurately in real time without stale state.
   - **Outcome:** Clear operational overview at the top of the dashboard.

3. **Backend API Validation & Edge-Case Test Suite (`Backend/test.http`)**
   - **How Code0 Helped:** Assisted in structuring an HTTP test suite covering valid creation (`201`), missing fields (`400`), schema `minlength` violations (`400`), non-existent 24-character ObjectIds (`404`), and malformed IDs (`400`).
   - **Independent Verification:** Executed each request against the running Express server and inspected HTTP response headers and JSON error payloads.
   - **Outcome:** Confirmed backend validation and `try/catch` error handlers prevent server crashes on malformed requests.

---

## Testing & Known Limitations

- **API & Workflow Testing:** Verified all CRUD flows (`GET`, `POST`, `PATCH`, `DELETE`), frontend form validation, filter combinations, and `400`/`404` error responses using `Backend/test.http` and browser testing.
- **Known Limitations:**
  - No user authentication or role-based access control (single-user triage board).
  - Incident descriptions are plain text without markdown formatting or attachment uploads.
