# 🚨 Emergency Campus – Smart Emergency Management System

## 📌 Project Overview

Emergency Campus is a Smart Emergency Management System designed to improve emergency reporting, tracking, and response coordination within a college campus.

The platform helps students report emergencies and enables campus authorities to monitor incidents, track their locations, and coordinate emergency response activities through a centralized system.

## 🎯 Problem Statement

During emergencies in college campuses, delays in reporting, communication gaps, and difficulties in identifying incident locations can affect response time.

Emergency Campus aims to address these challenges through a centralized digital platform for emergency reporting and management.

## ✨ Key Features

- **Emergency Reporting:** Allows students to report campus emergencies.
- **Incident Tracking:** Helps monitor reported emergency incidents.
- **Location Mapping:** Supports identifying emergency locations within the campus.
- **Response Coordination:** Helps campus authorities coordinate emergency responses.
- **Resource Management:** Supports allocation of emergency personnel and supplies.

## 🛠️ Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Backend | Java |
| Backend Framework | Spring Boot |
| Database | MongoDB |
| Communication | REST API |

## 🏗️ System Architecture

The project follows a three-layer architecture:

1. **Frontend:** React.js provides the user interface.
2. **Backend:** Spring Boot handles application logic and REST API requests.
3. **Database:** MongoDB stores and manages emergency-related information.

Frontend communicates with the backend through REST APIs, while the backend interacts with MongoDB for data storage and retrieval.

## 📂 Project Structure

```text
my-fullstack-project/
│
├── frontend/
│   └── React.js application
│
├── backend/
│   └── Spring Boot application
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js and npm
- Java JDK
- Maven
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Tharun155/my-fullstack-project.git
```

### 2. Run the Frontend

```bash
cd frontend
npm install
npm start
```

### 3. Run the Backend

Open another terminal:

```bash
cd backend
mvn spring-boot:run
```

### 4. Database Configuration

Configure your MongoDB connection in the backend application configuration.

Keep database credentials and other sensitive information in environment variables. Do not upload secrets to GitHub.

## 🚀 Future Enhancements

- Real-time emergency notifications.
- Improved campus navigation.
- Advanced emergency analytics.
- Enhanced mobile accessibility.

## 👨‍💻 Developer

**Tharun Vasudev**

GitHub: [@Tharun155](https://github.com/Tharun155)

---

⭐ If you find this project interesting, consider giving this repository a star!