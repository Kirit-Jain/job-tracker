# Job Application Tracker

A full-stack **MERN (MongoDB, Express, React, Node.js)** application designed to help job seekers organize their application process. Features a Kanban-style drag-and-drop interface to track jobs from "Applied" to "Offer".

 **Live Demo:** [CLICK HERE TO VIEW LIVE SITE](https://job-tracker-frontend-vrxu.onrender.com/)

---

## Screenshots

![Dashboard Preview](./assets/Dashboard-preview.png)


---

## Features

* **Kanban Workflow:** Drag and drop job cards between statuses (To Apply, Applied, Interviewing, Offer, Rejected).
* **Full CRUD:** Add new jobs, update their status, and delete old applications.
* **Search & Filter:** Instantly filter jobs by company name or position.
* **Responsive Design:** Fully optimized for Mobile (touch-friendly) and Desktop.
* **Cloud Persistence:** Data is stored securely in **MongoDB Atlas**.
* **Modern UI:** Styled with **Tailwind CSS** for a clean, minimal aesthetic.

---

## Tech Stack

**Frontend:**
* React (Vite)
* Tailwind CSS
* @hello-pangea/dnd (Drag and Drop)
* Axios

**Backend:**
* Node.js & Express.js
* MongoDB & Mongoose
* Cors & Dotenv

**Deployment:**
* **Frontend:** Render (Static Site)
* **Backend:** Render (Web Service)
* **Database:** MongoDB Atlas

---

## Local Installation & Setup

If you want to run this project locally on your machine, follow these steps:

### 1. Clone the Repository
```bash
git clone [https://github.com/YOUR_USERNAME/job-tracker.git](https://github.com/YOUR_USERNAME/job-tracker.git)
cd job-tracker
```

### 2. Setup Backend (server)
```bash
cd server
npm install
```
Create a .env file in the server folder:
```code snippet
PORT=5000
MONGO_URI=your_mongodb_connection_string
```
Start the server:
```bash
npm run dev
# Server running on http://localhost:5000
```

### 3. Setup Frontend (Client)
open a new terminal
```bash
cd client
npm install
```
Start react:
```bash
npm run dev
# Frontend running on http://localhost:5173
```

## Project Structure
```bash
job-tracker/
├── client/           # React Frontend
│   ├── src/
│   │   ├── components/  # Navbar, etc.
│   │   ├── pages/       # Dashboard, AddJobPage
│   │   └── services/    # API connection (Axios)
│   └── tailwind.config.js
│
└── server/           # Node.js Backend
    ├── config/       # Database connection
    ├── models/       # Mongoose Schema (Job)
    ├── routes/       # API Routes
    └── server.js     # Entry point
```


## Future Improvements
* **Authentication:** Add User Login/Signup (JWT) so multiple users can have private boards.

* **Job Details:** Add ability to save notes, salary, and job description links.

* **Analytics:** Visual charts showing application progress over time.


### Author
Built By Kirit Jain
* [LinkedIn](https://www.linkedin.com/in/kirit-jain-019a60288/)
* [GitHub](https://github.com/Kirit-Jain)
