# Student Management System

A full-stack web application to manage student records.
It allows users to add, view, update, delete, and search student information.

## Features

- Add new students
- View all students
- Update student details
- Delete student records
- Search students by name or courses

## Technologies Used

- HTML
- CSS
- JavaScript
- React.js
- Node.js
- Express.js
- MySQL
- Git & GitHub


## Project Structure

- backend/ - Contains server-side code and APIs
- frontend/ - Contains React frontend application
- README.md - Project documentation

## Installation & Setup

### Prerequisites

- Node.js
- MySQL
- npm

### Backend Setup

1. Navigate to the backend folder:

   cd backend

2. Install dependencies:

   npm install

3. Start the backend server:

   node server.js

   ### Frontend Setup

1. Open a new terminal and navigate to the frontend folder:

   cd frontend

2. Install dependencies:

   npm install

3. Start the frontend development server:

   npm run dev

   ### Database Setup

1. Open MySQL Workbench.
2. Create a database:

   CREATE DATABASE student_management;

3. Select the database:

   USE student_management;

4. Create the students table:

   CREATE TABLE students (
       id INT AUTO_INCREMENT PRIMARY KEY,
       name VARCHAR(100) NOT NULL,
       email VARCHAR(100) NOT NULL,
       mobileNumber VARCHAR(10) NOT NULL,
       course VARCHAR(50) NOT NULL
   );

   ### Environment Variables Setup

1. Create a `.env` file inside the backend folder.
2. Add the following details:

   DB_HOST=localhost
   DB_USER=***REMOVED***
   DB_PASSWORD=your_mysql_password
   DB_NAME=student_management

Note: Replace `your_mysql_password` with your own MySQL password.
Do not upload the `.env` file to GitHub.


## How to Run the Project

1. Start MySQL Server.
2. Start the backend server.
3. Start the frontend development server.
4. Open http://localhost:5173 in your browser.