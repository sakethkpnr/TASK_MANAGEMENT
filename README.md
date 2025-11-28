# Task Management System

A full-stack task management application with React frontend and Spring Boot backend.

## Project Structure

```
taskmanagement/
├── frontend/          # React frontend application
└── backend/           # Spring Boot backend application
```

## Features

### Frontend (React)
- User authentication (Sign In/Sign Up)
- Task CRUD operations
- Task filtering (All, Active, Completed, Overdue)
- Task search functionality
- Task sorting (by Date, Priority, Title)
- Task priority levels (High, Medium, Low)
- Task categories
- Task statistics dashboard
- Beautiful modern UI with gradient design
- Responsive design

### Backend (Spring Boot)
- RESTful API
- MySQL database integration
- User management
- Task management
- JPA/Hibernate for ORM
- CORS configuration
- Input validation

## Prerequisites

### Frontend
- Node.js 16+ and npm
- React 18+

### Backend
- Java 17+
- Maven 3.6+
- MySQL 8.0+

## Setup Instructions

### 1. Database Setup

1. Install MySQL if not already installed
2. Update database credentials in `backend/src/main/resources/application.properties`:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=your_password
   ```
3. The database `taskmanagement` will be created automatically on first run

### 2. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Build the project:
   ```bash
   mvn clean install
   ```

3. Run the Spring Boot application:
   ```bash
   mvn spring-boot:run
   ```

   Or run the main class: `TaskManagementApplication`

4. The backend API will be available at: `http://localhost:8080`

### 3. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. The frontend will be available at: `http://localhost:5173`

## API Endpoints

### User Endpoints
- `POST /api/users/register` - Register a new user
  - Body: `{ "username": "string", "email": "string", "password": "string" }`
- `POST /api/users/login` - Login user
  - Body: `{ "username": "string", "password": "string" }`
- `GET /api/users/{id}` - Get user by ID

### Task Endpoints
- `POST /api/tasks?userId={userId}` - Create a new task
- `GET /api/tasks?userId={userId}&filter={filter}` - Get all tasks (optional filter: active, completed, overdue)
- `GET /api/tasks/{id}?userId={userId}` - Get task by ID
- `PUT /api/tasks/{id}?userId={userId}` - Update task
- `DELETE /api/tasks/{id}?userId={userId}` - Delete task
- `PATCH /api/tasks/{id}/toggle-complete?userId={userId}` - Toggle task completion
- `DELETE /api/tasks/completed?userId={userId}` - Delete all completed tasks

## Database Schema

### Users Table
- `id` (Long, Primary Key)
- `username` (String, Unique)
- `email` (String, Unique)
- `password` (String)
- `created_at` (DateTime)

### Tasks Table
- `id` (Long, Primary Key)
- `title` (String)
- `description` (Text)
- `deadline` (DateTime)
- `priority` (Enum: LOW, MEDIUM, HIGH)
- `category` (String)
- `completed` (Boolean)
- `created_at` (DateTime)
- `user_id` (Long, Foreign Key)

## Technologies Used

### Frontend
- React 19
- Vite
- CSS3 (Modern gradients and animations)

### Backend
- Spring Boot 3.2.0
- Spring Data JPA
- MySQL Connector
- Maven

## Development Notes

- The backend automatically creates database tables on first run
- CORS is configured to allow requests from `http://localhost:5173`
- Passwords are stored in plain text (for demo purposes only - use BCrypt in production)
- All API endpoints require userId as a query parameter

## License

This project is for educational purposes.

