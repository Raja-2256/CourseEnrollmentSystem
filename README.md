# Cloud-Based Course Management System

## 📌 Project Overview

The **Cloud-Based Course Management System** is a serverless web application designed to manage courses, students, and faculty efficiently using cloud computing. The system provides role-based access for **Students**, **Faculty**, and **Administrators**, ensuring secure and organized academic operations.

This project is suitable for **final year / academic submissions** and demonstrates practical implementation of **cloud technologies and serverless architecture**.

---

## 🎯 Features

### 👨‍🎓 Student Module

* Student registration and login
* View all available courses
* Enroll and unenroll in courses
* View enrolled courses

### 👩‍🏫 Faculty Module

* Faculty login
* Add and update courses
* View courses created by faculty
* View enrolled students per course

### 👨‍💼 Admin Module

* Admin login
* View all faculty members
* View all courses and assigned faculty
* Block or unblock users

---

## 🛠️ Tech Stack

### Frontend

* HTML
* CSS
* JavaScript

### Backend (Serverless)

* AWS Lambda
* AWS API Gateway

### Database

* AWS DynamoDB

### Cloud Platform

* Amazon Web Services (AWS)

---

## ☁️ Cloud Architecture

1. Frontend communicates with backend using REST APIs.
2. AWS API Gateway handles HTTP requests.
3. AWS Lambda processes business logic.
4. AWS DynamoDB stores user, course, and enrollment data.
5. Role-based access ensures secure operations.

---

## 🚀 How to Run the Project

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/Cloud-Based-Course-Management-System.git
   ```

2. Open the project folder.

3. Update the `API_URL` in `script.js` with your AWS API Gateway URL.

4. Open `home.html` in a browser.

---

## 📂 Project Structure

```
├── home.html
├── student-login.html
├── faculty-login.html
├── admin-login.html
├── student-dashboard.html
├── faculty-dashboard.html
├── admin-dashboard.html
├── script.js
├── student-dashboard.css
├── faculty-dashboard.css
└── README.md
```

---

## 🔐 Security Features

* Role-based authentication (Student / Faculty / Admin)
* Secure API communication
* User blocking by admin

---

## 📘 Learning Outcomes

* Understanding of serverless architecture
* Hands-on experience with AWS services
* Implementation of REST APIs
* Role-based access control in web applications

---

## 👨‍💻 Author

**Raja M**
B.Tech – Information Technology

---

## 📄 License

This project is developed for educational purposes only.
