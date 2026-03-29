TaskFlow API – Full Stack Task Management Application
📌 Overview

TaskFlow API is a full-stack task management application built to demonstrate secure backend development and seamless frontend integration. The project implements user authentication using JWT and provides complete CRUD functionality for managing tasks.

This project was developed as part of a backend developer assignment, with a focus on clean API design, scalability, and security best practices.

🚀 Features
🔐 Authentication
User registration and login
JWT-based authentication
Protected routes for authorized users

📋 Task Management (CRUD)
Create new tasks
View all tasks
Update existing tasks
Delete tasks

🖥️ Frontend
Simple and clean UI
Login & Register pages
Protected dashboard
Real-time interaction with backend APIs

🛠️ Tech Stack

Backend:

Node.js
Express.js
JSON Web Token (JWT)

Frontend:

HTML
CSS (Glassmorphism UI)
JavaScript (Fetch API)
📂 Project Structure
TaskFlow-API/
│
├── backend/
│   ├── app.js
│   └── package.json
│
├── frontend/
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   └── styles.css
│
└── README.md

⚙️ Setup Instructions
1️⃣ Clone the Repository
git clone https://github.com/your-username/taskflow-api-fullstack.git
cd taskflow-api-fullstack

2️⃣ Run Backend
cd backend
npm install
node app.js

Server will run on:

http://localhost:5000
3️⃣ Run Frontend

Open the following files in your browser:

frontend/register.html
frontend/login.html
🔑 Authentication Flow
User registers with username & password
User logs in → receives JWT token
Token is stored in localStorage
Token is sent in headers for protected API calls

Example:

Authorization: Bearer <token>
📡 API Endpoints
Authentication
POST /api/v1/auth/register
POST /api/v1/auth/login
Tasks
GET /api/v1/tasks
POST /api/v1/tasks
PUT /api/v1/tasks/:id
DELETE /api/v1/tasks/:id

🔒 Security Notes
JWT is used for authentication and route protection
Token expiration is set for better security
Input validation is handled at basic level

📈 Scalability Considerations
Can be extended to use MongoDB or PostgreSQL
Password hashing can be added using bcrypt
Modular architecture (controllers, routes) can be implemented
Redis can be used for caching
Docker can be used for deployment

⚠️ Limitations
Data is currently stored in-memory (not persistent)
Passwords are not hashed (for simplicity in this version)

🧠 Future Improvements
Integrate MongoDB / PostgreSQL
Add bcrypt password hashing
Implement role-based access (admin/user)
Add Swagger API documentation
Improve UI/UX with modern frameworks

👨‍💻 Author

Developed by Sai Kiran Deepak Rao

⭐ Acknowledgment

This project was built as part of a backend developer internship assignment to demonstrate practical full-stack development skills.