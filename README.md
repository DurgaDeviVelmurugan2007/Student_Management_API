# Student Management API

## Project Description
The Student Management API is a RESTful backend application developed using Node.js, Express.js, and MySQL. It allows users to manage student records through CRUD operations.

## Technologies Used
- Node.js
- Express.js
- MySQL
- MySQL2
- dotenv
- Postman
- Git and GitHub

## Features
- Add a new student
- View all students
- View a student by ID
- Update student details
- Delete a student
- MySQL database connectivity

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get student by ID |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete a student |

## Installation and Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/DurgaDeviVelmurugan2007/Student_Management_API.git
   ```

2. Navigate to the project folder:
   ```bash
   cd student-management-api
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Create a `.env` file and configure your database credentials:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=student_management
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

## Testing
All API endpoints were tested using Postman.

## Author
Student Management API Project
