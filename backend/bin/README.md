# Task Management Backend

Spring Boot backend application for Task Management System.

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- MySQL 8.0+

## Setup Instructions

1. **Install MySQL** and create a database (or let the application create it automatically)

2. **Update database credentials** in `src/main/resources/application.properties`:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=your_password
   ```

3. **Build the project**:
   ```bash
   mvn clean install
   ```

4. **Run the application**:
   ```bash
   mvn spring-boot:run
   ```

   Or run the main class: `TaskManagementApplication`

5. **The API will be available at**: `http://localhost:8080`

## API Endpoints

### User Endpoints
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user
- `GET /api/users/{id}` - Get user by ID

### Task Endpoints
- `POST /api/tasks?userId={userId}` - Create a new task
- `GET /api/tasks?userId={userId}&filter={filter}` - Get all tasks (optional filter: active, completed, overdue)
- `GET /api/tasks/{id}?userId={userId}` - Get task by ID
- `PUT /api/tasks/{id}?userId={userId}` - Update task
- `DELETE /api/tasks/{id}?userId={userId}` - Delete task
- `PATCH /api/tasks/{id}/toggle-complete?userId={userId}` - Toggle task completion
- `DELETE /api/tasks/completed?userId={userId}` - Delete all completed tasks

## Database

The application will automatically create the database and tables on first run if they don't exist.

Tables:
- `users` - User information
- `tasks` - Task information

## Technologies Used

- Spring Boot 3.2.0
- Spring Data JPA
- MySQL
- Maven

