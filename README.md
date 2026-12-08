# 🩸 RaktSethu – Blood Bank Management System

**Connecting Blood Donors, Hospitals, and Recipients Through Technology.**

RaktSethu is a full-stack Blood Bank Management System designed to simplify blood donation and management. It provides a platform where donors, hospitals, and recipients can interact, manage blood-related requests, and access essential services.

The project includes a dedicated administrative panel for managing donors, hospitals, blood requests, and contact messages.

🌐 **Live Demo:** [RaktSethu – Main Website](https://blood-bank-management-system-steel-ten.vercel.app/)

🛠️ **Admin Panel:** [RaktSethu – Admin Dashboard](https://blood-bank-management-system-e31t.vercel.app/)

---

## ✨ Features

### 👥 Main Website
- User-friendly and responsive interface.
- Donor registration and management.
- Hospital information and management.
- Blood request management.
- Appointment-related functionality.
- Contact and communication functionality.
- Integration with the backend API.

### 🔐 Admin Panel
- Secure admin login.
- Admin dashboard.
- View and manage registered donors.
- View and manage hospitals.
- Manage blood requests.
- View and manage contact messages.
- Send messages through the administrative interface.

### ⚙️ Backend
- RESTful API architecture.
- MongoDB database integration.
- Express.js server.
- Separate main and admin backend services.
- CORS configuration for frontend integration.
- Password hashing using bcryptjs.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | bcryptjs, Token-based authentication |
| API Communication | Axios, Fetch API |
| Deployment | Vercel, Render |
| Version Control | Git, GitHub |

---

## 🏗️ Project Architecture

The application is divided into four major components:

```text
RaktSethu/
│
├── blood-bank/          # Main React frontend
│
├── admin-panel/         # Admin React frontend
│
├── server/              # Main Express backend
│
├── admin-server/        # Admin Express backend
│
├── .gitignore
└── README.md
```

### Application Flow

```text
                 ┌──────────────────────┐
                 │      RaktSethu       │
                 │    Main Website      │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │    Main Backend      │
                 │   Node + Express     │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │    MongoDB Atlas     │
                 └──────────────────────┘


                 ┌──────────────────────┐
                 │    Admin Panel       │
                 │      React.js        │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │    Admin Backend     │
                 │   Node + Express     │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │    MongoDB Atlas     │
                 │  + Main API Proxy    │
                 └──────────────────────┘
```

---

## 🚀 Live Deployment

The application is deployed using Vercel, Render, and MongoDB Atlas.

| Component | Deployment |
|---|---|
| Main Website | [Open Website](https://blood-bank-management-system-steel-ten.vercel.app/) |
| Admin Panel | [Open Admin Panel](https://blood-bank-management-system-e31t.vercel.app/) |
| Main Backend | [Render API](https://rakthsethu.onrender.com) |
| Admin Backend | [Render API](https://blood-bank-management-system-unsh.onrender.com) |
| Database | MongoDB Atlas |

---

## 💻 Local Installation and Setup

Follow these steps to run RaktSethu locally.

### 1. Clone the Repository

```bash
git clone https://github.com/shashank-ssr/Blood-Bank-Management-System.git
```

```bash
cd Blood-Bank-Management-System
```

### 2. Install Backend Dependencies

For the main backend:

```bash
cd server
npm install
```

For the admin backend:

```bash
cd ../admin-server
npm install
```

### 3. Install Frontend Dependencies

For the main frontend:

```bash
cd ../blood-bank
npm install
```

For the admin frontend:

```bash
cd ../admin-panel
npm install
```

### 4. Configure Environment Variables

Create the required `.env` files in the backend directories.

**Main Backend – `server/.env`**

```env
MONGO_URI=your_mongodb_connection_string
SESSION_SECRET=your_session_secret
NODE_ENV=development
MAIN_FRONTEND_URL=http://localhost:3000
ADMIN_FRONTEND_URL=http://localhost:3001
```

**Admin Backend – `admin-server/.env`**

```env
MONGO_URI=your_mongodb_connection_string
MAIN_API_URL=http://localhost:5000
NODE_ENV=development
ADMIN_FRONTEND_URL=http://localhost:3001
```

Replace the placeholder values with your actual configuration.

**Important:** Never upload `.env` files, database credentials, passwords, or secret keys to GitHub.

### 5. Run the Application

Start each component in a separate terminal.

Main Backend:

```bash
cd server
npm start
```

Admin Backend:

```bash
cd admin-server
npm start
```

Main Frontend:

```bash
cd blood-bank
npm start
```

Admin Frontend:

```bash
cd admin-panel
npm start
```

If your backend `package.json` uses a different start script, use the script defined there.

---

## 🔑 Admin Account Setup

The admin backend includes a seed script for creating the initial administrator account.

Before executing it:

1. Configure the admin backend's MongoDB Atlas connection.
2. Verify that the connection points to the intended production or development database.
3. Run the seed script:

```bash
cd admin-server
node seedAdmin.js
```

The script creates an admin account with a hashed password if one does not already exist.

**Security:** Change the initial default password before using the application in a real production environment. Never commit default credentials or hardcoded passwords to a public repository.

---

## 🔒 Security Considerations

- Password hashing using bcryptjs.
- Environment-based configuration.
- CORS restrictions for authorized frontend domains.
- Sensitive configuration kept outside source control.
- Separate administrative backend.
- Admin authentication before accessing protected dashboard routes.

---

## ☁️ Deployment Architecture

| Service | Platform |
|---|---|
| Main React Frontend | Vercel |
| Admin React Frontend | Vercel |
| Main Express Backend | Render |
| Admin Express Backend | Render |
| Database | MongoDB Atlas |

---

## 🎯 Project Objectives

- Simplify blood donor management.
- Improve communication between donors, hospitals, and recipients.
- Provide centralized administrative control.
- Build a scalable full-stack web application.
- Demonstrate practical implementation of the MERN stack.

---

## 🔮 Future Enhancements

- Real-time blood availability tracking.
- Location-based donor discovery.
- Email and SMS notifications.
- Advanced blood inventory management.
- Analytics and reporting dashboard.
- Improved authentication and role-based access control.
- Automated donor and recipient matching.

---

## 👨‍💻 Developer

**Shashank Singh Rajput**

MCA Student | Full Stack Developer

GitHub: [@shashank-ssr](https://github.com/shashank-ssr)

---

## 📜 License

This project is developed for educational and portfolio purposes.

---

**RaktSethu – Every Drop Counts. Every Connection Matters. 🩸**
