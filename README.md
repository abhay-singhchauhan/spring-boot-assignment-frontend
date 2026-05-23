# 🎓 Student Management System — Frontend

A modern, responsive React + TypeScript user interface for the **Student Management System** application. This frontend is built with Vite, styled with vanilla CSS, and is fully ready to connect to your Spring Boot REST API.

---

## ⚡ Quick Start (Setup in 3 Steps)

Follow these simple steps to get the application up and running locally:

### 1. Install Dependencies
Make sure you have [Node.js](https://nodejs.org/) installed, then run:
```bash
npm install
```

### 2. Configure Environment Variables
Copy the example environment file to create your local configuration:
```bash
copy .env.example .env
```
*(On macOS/Linux, run: `cp .env.example .env`)*

Open the `.env` file and set the URL of your running backend API:
```env
VITE_API_BASE_URL=http://localhost:8080/api
```

### 3. Start the Development Server
Launch the local dev server:
```bash
npm run dev
```
Once started, open your browser and navigate to:  
👉 **[http://localhost:5173](http://localhost:5173)**

---

## 🛠️ Available Scripts

You can run the following commands in the project directory:

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the local development server at `http://localhost:5173` |
| `npm run build` | Builds the production-ready optimized assets into the `dist/` folder |
| `npm run preview` | Runs the production build locally for previewing and testing |
| `npm run lint` | Runs ESLint to check for code quality and style issues |

---

## 🌟 Key Features

### 👤 Admin Portal
* **Admit Students:** Register new students with details like name, date of birth, gender, unique student code, and multiple addresses (permanent, correspondence, current).
* **Course Management:** Create and list available courses with course type, duration, and topics.
* **Enrollment:** Easily assign students to one or more courses.
* **Dynamic Search:** Search for students by name or view list of students enrolled in a specific course.

### 🎓 Student Portal
* **Easy Authentication:** Sign in securely using your unique student code and date of birth.
* **Profile Management:** Update personal contact details (email, mobile number, parents' names, and addresses).
* **My Courses:** Search and view enrolled courses, or choose to leave a course.

---

## 📂 Project Structure

A clean, modular organization of files:

```text
src/
├── api/          # Axios/fetch modules for backend communication (auth, admin, student)
├── components/   # Reusable UI elements, global layouts, and Protected Routes
├── context/      # Context providers managing global Authentication state
├── pages/        # Main pages (Admin dashboard, Student profile, Login screens)
├── types/        # Global TypeScript interfaces and type definitions
└── main.tsx      # Application entry point
```

---

<details>
<summary>📂 <b>Backend API Endpoint Reference</b> (Click to expand)</summary>

### Expected API Endpoints

Make sure your Spring Boot backend exposes the following REST endpoints. You can adjust the request/response mapping in `src/api/*.ts` if needed.

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **POST** | `/auth/admin/login` | Admin credentials check -> Returns `{ token, role }` |
| **POST** | `/auth/student/validate` | Student validation -> Returns `{ accessToken, role, studentId? }` |
| **POST** | `/admin/students` | Register/Admit a new student |
| **GET** | `/admin/students` | Get list of all students |
| **GET** | `/admin/students/search?name=` | Search students by name |
| **GET** | `/admin/students/by-course/:courseId` | Get students enrolled in a course |
| **POST** | `/admin/courses` | Create a new course |
| **GET** | `/admin/courses` | Get list of all courses |
| **POST** | `/admin/student/:studentId/course/:courseId` | Enroll a student in a course |
| **GET** | `/student/profile` | Retrieve the logged-in student's profile |
| **PUT** | `/student/profile` | Update the logged-in student's profile |
| **GET** | `/student/courses` | List enrolled courses for the student |
| **GET** | `/student/courses/search?q=` | Search within enrolled courses |
| **DELETE**| `/student/courses/:courseId` | Leave an enrolled course |

### Example Request Payloads

#### Admit Student (`POST /admin/students`)
```json
{
  "name": "Jane Doe",
  "dateOfBirth": "2008-05-15",
  "gender": "FEMALE",
  "studentCode": "STU2024001",
  "addresses": [
    {
      "type": "PERMANENT",
      "line1": "123 Main St",
      "city": "Boston",
      "state": "MA",
      "postalCode": "02101",
      "country": "USA"
    }
  ]
}
```

#### Create Course (`POST /admin/courses`)
```json
{
  "name": "Mathematics 101",
  "description": "Introductory algebra",
  "courseType": "CORE",
  "duration": "12 weeks",
  "topics": "Algebra, equations, graphs"
}
```

</details>

---

## 🔒 Authentication & API Integration

- **Token Storage:** The app automatically manages the `Authorization: Bearer <token>` header for all authenticated requests once a user logs in. The token and current role are stored securely in `localStorage`.
- **Proxy Configuration:** During local development, Vite is set up to proxy `/api` requests directly to `http://localhost:8080` (defined in `vite.config.ts`).
