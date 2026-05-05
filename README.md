# Student Management Frontend

##  Overview

This is the frontend of the Course Management System built using **React**.
It connects to an ASP.NET Core Web API backend to manage students and authentication.

---

##  Features

* Login using JWT authentication (via cookies)
* View all students
* Add new student
* Edit student data
* Delete student
* Navigation using React Router

---

##  Technologies Used

* React
* Axios
* React Router DOM

---

##  Authentication

* Uses JWT stored in HTTP-only cookies
* Axios configured with `withCredentials: true`
* Backend handles authentication and authorization

---

##  Project Structure

* `pages/` → contains pages like Login, Students, AddStudent, EditStudent
* `services/` → API calls using Axios
* `App.jsx` → routing and navigation

---

##  How to Run

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open in browser:

```text
http://localhost:5173
```

---

##  Backend

Make sure the backend API is running on:

```text
http://localhost:5109
```

---

##  Author

Amany Zayed 211004113
