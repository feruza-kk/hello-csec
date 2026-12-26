
# Student Management REST API

## Description
A RESTful API built using Node.js and Express.js
to manage student records.

## Technologies
- Node.js
- Express.js
- UUID

## Installation

1. Clone the repository.
2. Install dependencies:

   npm install

3. Start the development server:

   npm run dev

## Base URL
http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /students | Create student |
| GET | /students | Get all students |
| GET | /students/:id | Get student by ID |
| PUT | /students/:id | Update student |
| DELETE | /students/:id | Delete student |

## Error Handling
The API handles missing students, invalid
input, invalid JSON, and unknown routes.
