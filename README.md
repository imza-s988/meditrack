# 🏥 MediTrack — Full-Stack Healthcare Management Portal


MediTrack is an end-to-end web application built to streamline clinic operations. It bridges the gap between patients booking appointments and medical staff managing schedule requests seamlessly.

---

## 🌟 Key Highlights & Core Capabilities

- **🔐 End-to-End Authentication:** 
Secure signup/login using JWTs stored in HTTP-only cookies.
- **🛡️ Role-Based Access Control (RBAC):**
 Built-in client and server route guards protecting Patient and Staff boundaries.
- **📅 Interactive Patient Dashboard:**
 Patients can request, view, and track their personal appointment history.
- **📋 Dedicated Staff Portal:**
 Clinical staff can review incoming requests and update status to **Approved** or **Rejected**.

---

## 📂 System Architecture & File Directory

### 🖥️ Client Side (`/client`)

| File / Directory | Purpose & Responsibility |
| :--- | :--- |
| `src/api/axios.js` | Configures BaseURL (`http://localhost:5000/api`) and sets `withCredentials: true` for cookie handling. |
| `src/components/Navbar.jsx` | Top navigation bar displaying links based on authentication and active user roles. |
| `src/components/ProtectedRoute.jsx` | Restricts route access; redirects unauthorized users to Login or Forbidden pages. |
| `src/features/auth/authSlice.js` | Redux state for user authentication (`login`, `register`, `logout`, `auth/me`). |
| `src/pages/Dashboard.jsx` | Main view for patients to book and check their appointment statuses. |
| `src/pages/StaffPanel.jsx` | High-privilege dashboard for staff to manage all clinic appointments. |
| `src/pages/ForgotPassword.jsx` | Handles password reset requests directly printed to server logs for dev testing. |

---

### ⚙️ Server Side (`/server`)

| File / Directory | Purpose & Responsibility |
| :--- | :--- |
| `server.js` | Main entry point; initializes Express middleware, CORS, cookie parser, and MongoDB connection. |
| `models/User.js` | MongoDB Schema defining user credentials, hashed passwords, and assigned roles (`patient` / `staff`). |
| `models/Appointment.js` | MongoDB Schema storing appointment details, date, time, and status (`pending`, `approved`, `rejected`). |
| `middleware/authMiddleware.js` | Verifies JWT tokens from cookies and enforces role permissions before executing API routes. |
| `routes/auth.js` | Handles user authentication API endpoints (`/register`, `/login`, `/logout`, `/me`). |
| `routes/appointments.js` | API routes for patients to create and fetch their specific appointments. |
| `routes/staff.js` | API routes exclusive to staff for fetching all appointments and updating approval statuses. |

---

## ⚡ Quick Start & Local Setup

### 1️⃣ Run Backend Server
```bash
 cd server
 npm install
 npm run dev
Frontend setup::::

 cd client
 npm install
 npm run dev