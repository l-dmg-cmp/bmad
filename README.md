# Talent Marketplace Migration

This repository contains the migration of the Talent Marketplace application from Ruby on Rails to a modern stack using Java Spring Boot for the backend and React for the frontend.

## Development Environment Setup

This guide provides instructions for setting up and running the local development environment.

### Prerequisites

- Docker and Docker Compose
- Java 17 or higher
- Maven
- Node.js and npm

### 1. Database Setup

The PostgreSQL database runs in a Docker container. To start the database, run the following command from the root of the project:

```bash
docker-compose up -d
```

This will start a PostgreSQL container with the necessary database and schema initialized from `db/init.sql`.

### 2. Backend

The backend is a Java Spring Boot application. To run the backend, navigate to the `backend` directory and run the following command:

```bash
cd backend
mvn spring-boot:run
```

The backend will be available at `http://localhost:8080`.

### 3. Frontend

The frontend is a React application. To run the frontend, navigate to the `frontend` directory, install the dependencies, and start the development server:

```bash
cd frontend
npm install
npm start
```

The frontend will be available at `http://localhost:3000`.