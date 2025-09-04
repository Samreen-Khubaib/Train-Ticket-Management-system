# 🚆 OnTrack System- Train Ticket Management System

A **web-based Train Ticket Management System** built with **HTML, CSS, JavaScript, and Node.js**.  
This project allows users to book tickets, view schedules, manage payments, and handle user authentication in a simple interface.

---

## 📂 Project Structure

- **aboutus.html / aboutus.css** – About us page.  
- **admin.html** – Admin dashboard.  
- **animations.js** – JavaScript animations for UI.  
- **app.js** – Main Node.js application file.  
- **bookticket.html / bookticket.css / bookticket.js** – Train ticket booking page.  
- **login.html / login.css / login.js** – Login screen with validation.  
- **main.html / main.css** – Main landing page of the application.  
- **package.json / package-lock.json** – Project dependencies and configuration.  
- **paymentDetails.html** – Payment details page.  
- **payments.css** – Styling for payments page.  
- **revenue.html** – Revenue reports for admin.  
- **Routes.html** – Train routes page.  
- **schedules.html / schedules.css** – Train schedules page.  
- **signup.html / signup.css / signup.js** – User registration page.  
- **start.html** – Start page for the system.  
- **Traindatabase.sql** – Database schema for storing train details, users, tickets, etc.  
- **travels.html** – Travel details page.  
- **userpage.html** – User dashboard after login.  

---

## ⚡ Features

- 🔑 User authentication (Signup/Login)
  
- 🎟️ Book train tickets online
  
- 📅 View train schedules and routes
   
- 💳 Payment processing page
   
- 📊 Admin panel for revenue and ticket management
  
- 🖥️ Responsive front-end with HTML/CSS/JS  
- 🗄️ Database integration with SQL
  

---

## 🔧 Installation & Setup

1. Clone the repository:
   git clone https://github.com/your-username/sda-train-ticket-management.git
   cd sda-train-ticket-management

2. Install dependencies:
   npm install

3. Import the database:
   Open Traindatabase.sql in your SQL tool (MySQL, PostgreSQL, etc.)
   Run the script to create required tables.

4. Start the server:
   node app.js

5. Open in browser:
   http://localhost:3000

---

## 🔑 Environment Variables

Create a .env file in the root folder (not committed to GitHub). Example:

DB_HOST=localhost
DB_USER=root
DB_PASS=password
DB_NAME=traindb
PORT=3000

---

### 🚀 Technologies Used

Frontend: HTML, CSS, JavaScript

Backend: Node.js

Database: PostgreSQL

Other: Express.js, npm
