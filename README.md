# 🎁 Gift Declaration Portal

## 📌 Overview

Gift Declaration Portal is a full-stack MERN application that helps organizations manage employee gift declarations with a structured approval workflow.

It ensures compliance with company policies through **role-based access control** and **multi-level approvals**.

---

## 🌐 Live Demo

👉 [Visit Demo](https://gift-declaration-frontend.onrender.com/)

---

## 🚀 Features

### 👤 Employee

* Submit gift declaration
* View own declarations
* Track approval status

### 🧑‍💼 Admin Roles

* **HR** – First level approval
* **HOD** – Second level approval
* **Compliance Officer** – Final approval

---

## ⚙️ Approval Workflow

* 💰 Gift < 10,000 → HR Approval
* 💰 10,000 – 50,000 → HR + HOD Approval
* 💰 > 50,000 → HR + HOD + Compliance Approval

---

## 🛠️ Tech Stack

### Frontend

* React (Vite)
* Tailwind CSS
* React Router

### Backend

* Node.js
* Express.js
* MongoDB
* JWT Authentication

---

## 🔐 Authentication

* Secure login using JWT
* Role-based authorization
* HTTP-only cookies for security

---

## 📂 Project Structure

```
Gift-Declaration-Portal
│
├── backend/
├── frontend/
├── .gitignore
└── README.md
```

---

## ▶️ Run Locally

### Backend

```bash
cd backend
npm install
npm start
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 🔑 Environment Variables

### Backend (.env)

```
MONGO_URI=your_mongodb_url
JWT_SECRET=your_secret_key
PORT=your_port
```

### Frontend (.env)

```
VITE_API_URL=your_backend_api_url
```

---

## 📌 Future Improvements

* Email notifications
* File upload for gift proof
* Dashboard analytics
* Advanced filtering

---

## 👨‍💻 Author

Rohit Kuwar

---

## ⭐ Note

This project demonstrates a real-world enterprise approval workflow system with role-based access control.
