# Medical Report Analyzer - Project Knowledge

This document serves as a comprehensive guide to the Medical Report Analyzer project. It is designed to explain the architecture, features, and technical decisions of the application in simple terms, making it ideal for learning, teaching, or presenting to reviewers.

---

## 1. Project Overview

### What the Medical Report Analyzer does
The Medical Report Analyzer (MedConnect-AI) is a full-stack web application that allows users to upload complex medical documents (like blood test results or imaging reports) and instantly receive a simple, plain-English summary of their health. 

### The problem it solves
Medical reports are notoriously difficult for patients to read. They are filled with medical jargon, confusing acronyms, and complex reference ranges. Patients often experience anxiety while waiting for their doctor to explain the results. This application bridges that gap by providing an immediate, easy-to-understand breakdown of the report.

### Target users
- Patients who want to understand their lab results without waiting days for a doctor's call.
- Caregivers managing the health records of family members.

### Main value of the application
It empowers patients with knowledge, reduces medical anxiety, and organizes personal health data in a secure, digital format.

### The Complete User Journey
1. A user visits the landing page and chooses to upload a report.
2. They select a PDF or image of their medical report.
3. The system extracts the text from the file (using OCR if it's an image).
4. An AI (Gemini) reads the text, finds the important numbers, compares them to normal ranges, and writes a simple summary.
5. The user sees a dashboard showing exactly what needs attention, what is normal, and what complex medical terms mean.
6. The user can optionally create an account to save this report to their secure profile.

---

## 2. Current Project Status

### What is currently implemented
- [x] File upload (PDF, JPG, PNG)
- [x] Text extraction from PDFs and Images (OCR via Tesseract/PyMuPDF)
- [x] AI analysis using Google Gemini 2.5 Flash
- [x] Structured JSON data generation from raw text
- [x] Modern React frontend with Tailwind CSS
- [x] FastAPI backend with background task processing
- [x] PostgreSQL database integration using SQLAlchemy
- [x] Full JWT Authentication (Login, Register, Protected Routes)
- [x] Alembic Database Migrations
- [x] Guest user flow and post-analysis "Claim Report" functionality

### What is partially implemented
- [ ] User Dashboard (Page exists but needs real data fetching for past reports)

### What is not implemented yet / Planned for the future
- [ ] Report History view
- [ ] Health Trend Graphs (tracking a biomarker like Cholesterol over time)
- [ ] Health Calendar / Reminders
- [ ] AI Chat to ask follow-up questions about the report
- [ ] RAG (Retrieval-Augmented Generation) for deeper medical context

---

## 3. Complete System Architecture

```mermaid
graph TD
    Client[React Frontend] -->|HTTP POST /upload| API(FastAPI Backend)
    API -->|Save Task| DB[(PostgreSQL DB)]
    API -->|Trigger Background Task| Worker[Background Process]
    Worker -->|Extract Text| OCR[PyMuPDF / Tesseract OCR]
    Worker -->|Send Text| LLM[Google Gemini AI]
    LLM -->|Return Structured JSON| Worker
    Worker -->|Update DB Models| DB
    Client -->|HTTP GET /task/id| API
    API -->|Fetch Status| DB
```

### Explanation of the Layers
- **Frontend (React/Vite)**: This is what the user sees in their browser. It handles the UI, form submissions, routing, and displays the final results. It was chosen for its component-based architecture and fast rendering.
- **Backend (FastAPI)**: This is the server. It receives files, manages security (authentication), talks to the database, and coordinates the heavy lifting. FastAPI was chosen because it is incredibly fast and built specifically for modern Python APIs.
- **AI/OCR Services**: This layer interprets the data. `PyMuPDF` reads text from PDFs, `Tesseract` reads text from images, and `Gemini` understands the medical context.
- **Database (PostgreSQL)**: This permanently stores users, tasks, and reports. PostgreSQL was chosen because it is a robust, production-ready relational database that also supports storing complex JSON data (JSONB).

---

## 4. Complete User Flow

### Current Flow
1. **User** visits the site.
2. **Frontend** shows the Landing Page with options to Login, Register, or Continue as Guest.
3. User selects **Upload Medical Report**.
4. **FastAPI Backend** receives the file and immediately returns a `task_id`, pushing the heavy work to the background.
5. **OCR Processing** extracts raw text from the file.
6. **Gemini Analysis** reads the text and extracts biomarkers.
7. **Structured Medical Data** and an **AI Explanation** are generated.
8. The Frontend continually asks the Backend "Is the task done?" (Polling).
9. When done, the **Frontend Results Page** displays the beautiful analysis.

### Future Flow
1. **Landing Page**
2. **Login / Register**
3. **Dashboard** (Shows past health trends)
4. **Upload Report**
5. **AI Analysis**
6. **Save Report** (Currently implemented)
7. **Report History** (View old reports)
8. **Health Trends** (See graphs of biomarkers over time)
9. **AI Chat** (Ask the AI "Should I be worried about my Vitamin D?")

---

## 5. Frontend Architecture

- **Framework**: React 19 (via Vite)
- **Language**: TypeScript (ensures code safety by strictly defining what data looks like)
- **Styling**: Tailwind CSS (utility classes for rapid, beautiful UI development)
- **Routing**: `react-router-dom` (handles moving between pages without reloading the browser)

### Folder Structure
- `src/components/`: Reusable UI pieces (e.g., `ProtectedRoute.tsx`).
- `src/context/`: Global state management (e.g., `AuthContext.tsx`).
- `src/layouts/`: Page wrappers (e.g., `MainLayout.tsx` which includes the Navbar).
- `src/pages/`: Full screen views (Landing, Login, Register, Upload, Processing, Results, Dashboard).
- `src/utils/`: Helper functions (e.g., `api.ts` for Axios).

### Important Components & Concepts
- **`AuthContext.tsx`**: 
  - *What it does*: Keeps track of whether a user is logged in.
  - *Why it exists*: Without this, every page would have to independently check the user's token.
  - *Data sent/received*: Holds the `user` object and JWT `token`. Provides `login()` and `logout()` functions.
- **`api.ts` (Axios Interceptor)**:
  - *What it does*: Automatically attaches the JWT token (`Authorization: Bearer <token>`) to every request sent to the backend.
  - *Why it exists*: Saves developers from manually adding the token to every single API call.
- **`ProtectedRoute.tsx`**:
  - *What it does*: Wraps around private pages (like Dashboard). If a user isn't logged in, it forces them to the Login page.

---

## 6. Backend Architecture

The backend is built with FastAPI and follows a modular structure.

### Structure
- **Routes** (`main.py`, `auth.py`): The "doors" to the server. They define the URLs (e.g., `/api/auth/login`) that the frontend calls.
- **Services/Utilities** (`ai_parser.py`, `ocr_utils.py`, `security.py`): The "workers". They do specific jobs like hashing passwords or calling the Gemini API.
- **Models** (`models.py`): The "blueprints" for the database tables (SQLAlchemy).
- **Schemas**: (Defined as Pydantic classes like `UserCreate` inside `auth.py`). They validate the exact shape of incoming JSON requests.
- **Dependencies** (`dependencies.py`): Functions that run *before* a route executes, like `get_current_user` which verifies a JWT token.

### Request Lifecycle Example (Login)
1. **Frontend Request**: User submits email/password.
2. **API Route**: `/api/auth/login` receives the data.
3. **Validation**: FastAPI automatically checks if the email and password are provided (Schema Validation).
4. **Service Logic**: The database is queried for the user. `verify_password()` hashes the input and compares it to the database.
5. **Response**: A JWT access token is generated and returned to the Frontend.

---

## 7. API Documentation

| Endpoint | HTTP Method | Purpose | Auth Required? | Request Data | Response Data |
|----------|-------------|---------|----------------|--------------|---------------|
| `/api/auth/register` | POST | Create a new user account | No | JSON: email, password, first_name, last_name | JSON: access_token, user_id |
| `/api/auth/login` | POST | Authenticate user | No | Form: username (email), password | JSON: access_token, user_id |
| `/api/auth/me` | GET | Get current user details | Yes | None | JSON: id, email |
| `/upload` | POST | Upload a medical report | Optional | Form-Data: file (PDF/Image) | JSON: task_id, message |
| `/task/{task_id}` | GET | Check status of an upload | No | None | JSON: status, text, data, error |
| `/api/tasks/{task_id}/claim` | POST | Link a guest report to a user | Yes | None | JSON: message |

---

## 8. Database Architecture

The database is PostgreSQL, accessed via SQLAlchemy (an ORM). 

An **ORM (Object-Relational Mapper)** lets developers write Python code instead of raw SQL queries to talk to the database.

### Core Tables
- **users**: Stores authentication details.
  - *Columns*: id (Primary Key), email, hashed_password.
- **user_profiles**: Stores personal information.
  - *Columns*: id, user_id (Foreign Key), first_name, last_name.
  - *Relationship*: One-to-One with users.
- **tasks**: Tracks the background processing of uploaded files.
  - *Columns*: id (UUID String), user_id, status, text, data (JSONB).
  - *Why JSONB?*: JSONB allows us to store the complex, nested AI output without creating 50 different columns.
- **reports**: The central record of a medical document.
  - *Columns*: id, user_id (Foreign Key to users), title, created_at.
- **test_results**: Individual biomarker readings extracted from a report.
  - *Columns*: id, report_id (Foreign Key), biomarker_name, value, unit, range, status.
- **ai_analyses**: The generated summaries and recommendations.
  - *Columns*: id, report_id, summary, detected_anomalies (JSONB).

### Terminology Explained
- **Primary Key**: A unique ID for a specific row (like a Social Security Number for data).
- **Foreign Key**: A column that holds the Primary Key of *another* table, linking them together (e.g., `user_id` inside `reports` tells us *which* user owns the report).
- **One-to-Many**: One user can have many reports.
- **UUID**: A long, random string used as an ID (e.g., `550e8400-e29b-41d4-a716-446655440000`). Used for tasks so they are unguessable.

---

## 9. Medical Report Data Flow

1. **File Upload**: The frontend sends a PDF to `/upload`.
2. **Task Creation**: The backend creates a `Task` in the database with status `processing` and returns the `task_id` to the frontend.
3. **Background Process**: A background worker grabs the file.
4. **Text Extraction (OCR)**: `PyMuPDF` reads the PDF. If it's an image, `pytesseract` reads the pixels and converts them to words.
5. **AI Processing**: The raw, messy text is sent to the Gemini AI API with a strict prompt demanding structured JSON.
6. **Database Records Created**: The backend parses the AI's JSON and creates rows in `reports`, `ai_analyses`, and `test_results`.
7. **Task Updated**: The `Task` row is updated to `completed` and the AI data is saved into its `data` column.
8. **Frontend Polling**: The frontend, which has been checking `/task/{id}` every 2 seconds, sees the status is `completed` and redirects the user to the Results page.

---

## 10. AI Architecture

- **Model Used**: Google Gemini 2.5 Flash.
- **What it does**: It acts as a medical data parser. It is given messy text and asked to identify patient info, pull out every test result (Name, Value, Unit, Range), and write a simple summary.
- **What it does NOT do**: It does not make official medical diagnoses. A disclaimer is prominently displayed.
- **Response Format**: It is forced to respond strictly in a predefined JSON Schema so the backend code doesn't crash when trying to read it.

### Clarifying Terminology
- **OCR (Currently Implemented)**: Optical Character Recognition. Turning images into text.
- **Information Extraction (Currently Implemented)**: The AI pulling specific facts (like cholesterol levels) out of a paragraph.
- **LLM (Currently Implemented)**: Large Language Model. The brain (Gemini) that understands the text.
- **RAG (Planned)**: Retrieval-Augmented Generation. In the future, we could feed the AI a library of verified medical textbooks, so it references *those books* when explaining a disease to the user, rather than relying solely on its internal memory.

---

## 11. Authentication and Authorization

- **Authentication ("Who are you?")**: Handled by checking the user's email and verifying their password using `bcrypt` (which securely hashes passwords so even the database admin can't read them).
- **Authorization ("What are you allowed to do?")**: Handled via JWT (JSON Web Tokens). 
  - Once logged in, the server gives the frontend a cryptographic token. 
  - The frontend sends this token with every request.
  - The `get_current_user` backend dependency decodes this token to ensure the user actually owns the report they are trying to access.

### Guest User Flow
To reduce friction, users don't *have* to register to use the app.
1. Guest uploads a report (User ID is `None`).
2. They see their results.
3. They click "Save to Account" on the frontend.
4. They are taken to Register. They sign up and are automatically logged in.
5. The frontend immediately calls `/api/tasks/{task_id}/claim`.
6. The backend finds the task, sets its `user_id` to the new user, and also updates the associated `Report` table to belong to that user.

---

## 12. Alembic Database Migrations

**What is it?** 
Alembic is a tool that tracks changes to your SQLAlchemy database models over time. 

**Why use it?**
Without Alembic, if you add a new column to `models.py`, your database won't know about it. You would have to manually write SQL to alter the table, or delete the whole database and start over. Alembic writes and runs that SQL for you.

**The Workflow**:
1. You add a new class (table) to `models.py` (e.g., `User`).
2. You run: `alembic revision --autogenerate -m "Added User table"`
   *(Alembic looks at `models.py`, looks at the database, notices they are different, and writes a Python script describing the change).*
3. You run: `alembic upgrade head`
   *(Alembic runs the script, converting it into SQL and safely altering the database).*

---

## 13. Environment Variables

Environment variables keep secrets out of the source code.

- `DATABASE_URL`: The connection string to PostgreSQL. (Secret).
- `GEMINI_API_KEY`: The password to use Google's AI. (Secret).
- `JWT_SECRET_KEY`: A long random string used to cryptographically sign user login tokens. If a hacker gets this, they can forge logins. (Secret).
- `JWT_ALGORITHM`: Typically `HS256`.
- `JWT_ACCESS_TOKEN_EXPIRE_MINUTES`: How long before a user is forced to log in again.

**Why `.env` should not be committed to GitHub**: Anyone who sees your repository would immediately have full access to your database and AI billing account. We use a `.env.example` file to show developers *what* variables they need, without providing the actual secrets.

---

## 14. Git and GitHub Workflow

**Basic Developer Workflow**:
1. `git pull` (Get latest changes from the team).
2. `git checkout -b feature/auth-system` (Create an isolated "branch" to work on).
3. Write code and test it.
4. `git add .` (Stage the changes).
5. `git commit -m "Added JWT login system"` (Save the changes with a message).
6. `git push origin feature/auth-system` (Upload branch to GitHub).
7. Open a **Pull Request** on GitHub (Ask the team to review the code).
8. Once approved, the code is **Merged** into the `main` branch.

**`.gitignore`**: A file that tells Git to ignore certain files (like the `.env` file, the `venv/` folder containing gigabytes of Python packages, and the `temp_uploads/` folder).

---

## 15. Error Handling

- **Frontend**: Handled gracefully using try/catch blocks. If a login fails, the error message from the backend is displayed in a red UI box, rather than crashing the app.
- **Backend**: Handled using FastAPI's `HTTPException`.
  - `400 Bad Request`: (e.g., "Email already registered", "File too large").
  - `401 Unauthorized`: (e.g., "Incorrect password", "Invalid token").
  - `403 Forbidden`: (e.g., "You cannot claim a report that belongs to someone else").
  - `404 Not Found`: (e.g., "Task ID does not exist").
  - `422 Unprocessable Entity`: FastAPI throws this automatically if the frontend sends a String when the backend expected an Integer.

---

## 16. Security

**Implemented Practices**:
- **Password Hashing**: Storing passwords as unreadable hashes using `bcrypt`.
- **JWT Authorization**: Protecting routes to ensure users only see their own data.
- **Environment Variables**: Hiding API keys from source code.
- **File Validation**: Refusing uploads that aren't PDFs or Images, and enforcing a 10MB size limit.

---

## 17. Deployment Architecture (Planned)

When moving from local development to production:
- **Frontend**: Will be built into static HTML/JS and hosted on a CDN (like Vercel or Netlify).
- **Backend**: Will be hosted on a cloud server (like Render, Heroku, or AWS) running `uvicorn` (a production-grade server).
- **Database**: Will use a managed Cloud PostgreSQL instance (like Supabase or Neon), replacing the local database.

---

## 18. Teacher/Interviewer Explanation Section

### How I Would Explain This Project
"MedConnect-AI is a full-stack application I built to solve the problem of incomprehensible medical reports. I built the backend using FastAPI and PostgreSQL, which handles file uploads and coordinates with Google's Gemini AI to extract structured medical data from PDFs using OCR. The frontend is built with React and Tailwind CSS, allowing users to upload reports without friction, view a beautiful dashboard of their health metrics, and seamlessly create an account using JWT authentication to save their reports to their private history. I focused heavily on a clean architecture, separating my API routes from my AI services, and utilizing Alembic for safe database migrations."

### Common Questions a Teacher/Interviewer May Ask

**1. Why did you choose FastAPI?**
*Simple*: It's fast and easy to write.
*Technical*: FastAPI uses modern Python features like async/await and Pydantic. It automatically validates incoming JSON requests and automatically generates interactive Swagger API documentation, which massively speeds up frontend development.

**2. Why PostgreSQL instead of MongoDB?**
*Simple*: Medical data is highly structured, so a relational database makes sense.
*Technical*: While reports have a rigid relational structure (Users own Reports, Reports have Test Results), PostgreSQL also offers `JSONB` columns. This gave me the best of both worlds: strict relational integrity for user ownership, and NoSQL-like flexibility for dumping the complex, nested AI output into the `tasks` and `ai_analyses` tables.

**3. How does authentication work?**
*Simple*: Users get a digital wristband when they log in.
*Technical*: I implemented stateless JWT (JSON Web Token) authentication. On successful login, the backend signs a payload containing the user's email with a secret key. The frontend stores this token and passes it in the `Authorization` header. The backend validates the signature on subsequent requests, meaning we don't have to query the database just to know who the user is.

**4. How do you prevent one user from seeing another user's reports?**
*Simple*: Every report has an owner tag.
*Technical*: Route authorization. When a user requests a report, the `get_current_user` dependency extracts their ID from the JWT. The database query is explicitly written as `db.query(Report).filter(Report.id == req_id, Report.user_id == current_user.id)`. If it's not theirs, the database returns nothing.

**5. What happens when a guest registers after analyzing a report?**
*Simple*: The app remembers the report they just did and attaches it to their new account.
*Technical*: The frontend holds the `task_id` in React Router state. When the user completes the registration POST request and receives a JWT, the frontend immediately fires a secondary POST request to `/api/tasks/{task_id}/claim`. The backend verifies the task has no owner, and updates both the Task and the Report foreign keys to match the newly authenticated user.

---

## 19. Glossary

- **React**: A JavaScript library for building user interfaces using components.
- **FastAPI**: A modern, high-performance web framework for building APIs with Python.
- **REST API**: A standard way for frontends and backends to communicate over the internet using URLs and HTTP methods (GET, POST).
- **SQLAlchemy**: An ORM for Python that translates Python classes into SQL database tables.
- **Alembic**: A migration tool for SQLAlchemy that safely updates database structures.
- **JSONB**: A specific data type in PostgreSQL for storing JSON data efficiently so it can be searched.
- **JWT**: JSON Web Token. A secure, encrypted string used to prove a user is logged in.
- **OCR**: Optical Character Recognition. Software that reads text from images.
- **LLM**: Large Language Model. Advanced AI (like Gemini or ChatGPT) trained on massive amounts of text to understand human language.

---

## 20. Current Codebase Reality Check

*This section exists to ground this documentation in absolute reality based on the current state of the source code.*

**Features that ACTUALLY exist right now in the code:**
- FastAPI backend serving endpoints (`/upload`, `/task/{id}`, `/api/auth/register`, `/api/auth/login`, `/api/auth/me`, `/api/tasks/{task_id}/claim`).
- PyMuPDF and Pytesseract extracting text from files.
- Gemini API integration forcing a strict JSON schema output.
- SQLAlchemy database models for Auth, Tasks, Reports, and AI Analyses.
- Alembic migration environment successfully configured.
- React frontend with complete UI for Landing, Upload, Processing, Results, Login, and Register.
- React AuthContext managing global auth state and saving tokens to localStorage.
- ProtectedRoute wrapper forcing redirects for unauthenticated users.

**Features that are PARTIALLY implemented:**
- **Dashboard**: The UI route exists and loads, but it currently only displays a placeholder "Welcome back" message rather than querying the database for a list of past reports.

**Features that are ONLY planned (Do not exist in code yet):**
- Historical trends graphs.
- AI Chat functionality.
- RAG (Retrieval-Augmented Generation) document stores.
- Health calendars or reminders.
