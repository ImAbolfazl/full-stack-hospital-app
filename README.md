<img width="1919" height="965" alt="preview image" src="https://github.com/user-attachments/assets/d6c17abe-7e1d-4a5c-a519-94f9cd91ecdc" />


# Full Stack Hospital App

A full-stack hospital appointment application built with **ReactJS**, **NodeJS**, and **ExpressJS**. Users can register and log in to their account to reserve appointments, while admins can create, list, and delete appointments with a clean and responsive UI built using **ReactJS** and **Tailwind CSS**.

## Features

* User authentication & authorization using JWT
* Hashed passwords using BCrypt
* Admin and regular user roles
* MySQL database
* Browse available appointments
* Reserve and un-reserve appointments
* Admins can create and delete appointments
* Backend server built using ExpressJS
* Clean and beginner-friendly code structure

## Libraries used

### Frontend

* React
* React Router
* Axios
* Tailwind CSS
* React Icons

### Backend

* Node.js
* Express.js
* CORS
* JsonWebTokens
* BCrypt
* mysql2

## Getting started with the project!

### Clone the Repository

```bash
git clone https://github.com/ImAbolfazl/full-stack-hospital-app
cd full-stack-hospital-app
```

### Database Setup

Create a MySQL database and the following tables:

```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    firstname VARCHAR(255) NOT NULL,
    lastname VARCHAR(255) NOT NULL,
    username VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) NOT NULL,
    number VARCHAR(20) NOT NULL,
    password VARCHAR(255) NOT NULL,
    isAdmin BOOLEAN DEFAULT 0
);

CREATE TABLE appointments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    doctor VARCHAR(255) NOT NULL,
    title VARCHAR(255) NOT NULL,
    place VARCHAR(255) NOT NULL,
    date DATE NOT NULL,
    time TIME NOT NULL,
    reserved BOOLEAN DEFAULT 0,
    userId INT,
    FOREIGN KEY (userId) REFERENCES users(id)
);
```

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend folder with the following variables:

```text
PORT=8080
MYSQL_HOST=localhost
MYSQL_USER=your-mysql-user
MYSQL_PASSWORD=your-mysql-password
MYSQL_DATABASE=your-database-name
SECRET_KEY=your-jwt-secret
```

Then start the server:

```bash
node --env-file=.env ./src/server.js
```

The backend will run on:

```text
http://localhost:8080
```

### Frontend Setup

Open another terminal:

```bash
cd frontend/hospital
npm install
npm run dev
```

Create a `.env` file in the frontend folder with the following variables:

```text
VITE_BACKEND_URL=http://localhost:8080
```

The frontend will run on:

```text
http://localhost:5173
```

Edit the CORS origin in `server.js` if you change the frontend URL.

## Auth Endpoints

### Register a new user

```http
POST /auth/register
```

Request Body:

```json
{
  "firstname": "Abolfazl",
  "lastname": "Doe",
  "username": "Abolfazl",
  "email": "abolfazl@example.com",
  "number": "1234567890",
  "password": "AbolfazlsPassword"
}
```

### Login to an already registered account

```http
POST /auth/login
```

Request Body:

```json
{
  "username": "Abolfazl",
  "password": "AbolfazlsPassword"
}
```

### Check current user / get profile + reserved appointments

```http
GET /auth/check
```

> Requires a JWT token in the request header.

### Check admin status

```http
GET /auth/admin
```

> Requires a JWT token in the request header, returns 200 if the user is an admin or 403 otherwise.

## Hospital / Appointment Endpoints

* All requests below other than `GET /hospital/appointments` require a JWT token in the request header:

```json
{
  "token": "a-jwt-token-that-is-created-after-login-or-register"
}
```

### Get all appointments

```http
GET /hospital/appointments
```

### Add a new appointment (admin only)

```http
POST /hospital/add
```

Request Body:

```json
{
  "doctor": "Dr. Smith",
  "title": "General Checkup",
  "place": "Room 204",
  "date": "2026-07-01",
  "time": "10:00"
}
```

### Reserve an appointment

```http
PUT /hospital/reserve
```

Request Body:

```json
{
  "id": 1
}
```

### Un-reserve an appointment

```http
PUT /hospital/unreserve
```

Request Body:

```json
{
  "id": 1
}
```

### Delete an appointment (admin only)

```http
DELETE /hospital/delete
```

Request Body:

```json
{
  "id": 1
}
```

## Learning Goals

This project was built to practice:

* REST APIs
* CRUD operations
* JWT-based authentication and role-based authorization
* React state management with Context API
* HTTP requests with Axios
* Express routing and middleware
* Full-stack application structure

## Author

Built by Abolfazl!
