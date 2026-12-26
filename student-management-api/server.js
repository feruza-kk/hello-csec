
const express = require("express");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Temporary student database
let students = [];

// Welcome route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to Student Management API"
    });
});

// CREATE - Add a new student
app.post("/students", (req, res) => {
    const { name, age, department, email } = req.body;

    if (!name || !age || !department || !email) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    if (!Number.isInteger(age) || age <= 0) {
        return res.status(400).json({
            success: false,
            message: "Age must be a positive integer"
        });
    }

    const student = {
        id: uuidv4(),
        name,
        age,
        department,
        email
    };

    students.push(student);

    res.status(201).json({
        success: true,
        message: "Student created successfully",
        data: student
    });
});

// READ - Get all students
app.get("/students", (req, res) => {
    res.status(200).json({
        success: true,
        count: students.length,
        data: students
    });
});

// READ - Get student by ID
app.get("/students/:id", (req, res) => {
    const student = students.find(
        (s) => s.id === req.params.id
    );

    if (!student) {
        return res.status(404).json({
            success: false,
            message: "Student not found"
        });
    }

    res.status(200).json({
        success: true,
        data: student
    });
});

// UPDATE - Update student by ID
app.put("/students/:id", (req, res) => {
    const student = students.find(
        (s) => s.id === req.params.id
    );

    if (!student) {
        return res.status(404).json({
            success: false,
            message: "Student not found"
        });
    }

    const { name, age, department, email } = req.body;

    if (!name || !age || !department || !email) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    if (!Number.isInteger(age) || age <= 0) {
        return res.status(400).json({
            success: false,
            message: "Age must be a positive integer"
        });
    }

    student.name = name;
    student.age = age;
    student.department = department;
    student.email = email;

    res.status(200).json({
        success: true,
        message: "Student updated successfully",
        data: student
    });
});

// DELETE - Delete student by ID
app.delete("/students/:id", (req, res) => {
    const index = students.findIndex(
        (s) => s.id === req.params.id
    );

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Student not found"
        });
    }

    const deletedStudent = students[index];

    students.splice(index, 1);

    res.status(200).json({
        success: true,
        message: "Student deleted successfully",
        data: deletedStudent
    });
});

// Handle invalid routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Handle invalid JSON and other errors
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400) {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON format"
        });
    }

    console.error(err);

    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
