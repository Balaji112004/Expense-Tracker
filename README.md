# Expense Tracker – Full Stack Application

A full-stack **Expense Tracker** application that helps users manage their daily expenses securely and visually.  
Users can register, log in, add, edit, and delete expenses, and analyze spending patterns using charts.

---

## ✨ Key Features

- User Registration & Login
- JWT-based Authentication & Authorization
- Add, Edit, Delete Expenses
- View **Yearly Expenses** using a **Bar Chart**
- View **Monthly Category-wise Expenses** using a **Pie Chart**
- Secure REST APIs with Spring Boot
- Responsive and modern UI

---

## 🛠 Technology Stack

### Frontend
- React (Vite)
- React Router DOM
- Recharts (Bar & Pie Charts)
- Tailwind CSS

### Backend
- Spring Boot
- Spring Security
- JWT Authentication
- JPA / Hibernate
- MySQL

---

## 📊 Expense Analytics

- **Yearly Expense Trend** → Bar Graph
- **Monthly Category Breakdown** → Pie Chart
- Filter expenses by month and year

---

## 🔐 Security

- JWT token-based authentication
- Authorization using Bearer Token
- Secure endpoints with Spring Security

---

## 🚀 Installation & Setup (Frontend + Backend)

expense-tracker/
├── frontend/ (React + Vite)
├── backend/ (Spring Boot)
└── README.md


---

## ▶️ Frontend Setup (React)

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install
npm install react-router-dom
npm install recharts

# Start development server
npm run dev

# Navigate to backend directory
cd backend

# Build the project
mvn clean install

# Run Spring Boot application
mvn spring-boot:run

### 📁 Project Structure

