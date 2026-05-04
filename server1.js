const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// ----------------------
// Custom Middleware (Logger)
// ----------------------
app.use((req, res, next) => {
    const currentTime = new Date().toLocaleString();

    console.log(`Request received at: ${currentTime}`);
    console.log(`${req.method} ${req.url}`);

    next();
});

// ----------------------
// Helper function
// ----------------------
const sendResponse = (res, message, data = null, status = 200) => {
    return res.status(status).json({
        message,
        time: new Date().toLocaleString(),
        data
    });
};

// ----------------------
// In-memory data
// ----------------------
let users = [];

// ----------------------
// Routes
// ----------------------

// Root
app.get('/', (req, res) => {
    sendResponse(res, "Server Running");
});

// Get all users
app.get('/users', (req, res) => {
    sendResponse(res, "Users fetched successfully", users);
});

// Get single user
app.get('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const user = users.find(u => u.id === id);

    if (!user) {
        return sendResponse(res, "User not found", null, 404);
    }

    sendResponse(res, "User fetched successfully", user);
});

// Add user
app.post('/users', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return sendResponse(res, "Name and email are required", null, 400);
    }

    const exists = users.find(u => u.email === email);
    if (exists) {
        return sendResponse(res, "Email already exists", null, 400);
    }

    const newUser = {
        id: users.length + 1,
        name,
        email
    };

    users.push(newUser);

    sendResponse(res, "User added successfully", newUser, 201);
});

// Delete user
app.delete('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
        return sendResponse(res, "User not found", null, 404);
    }

    users.splice(index, 1);

    sendResponse(res, "User deleted successfully");
});

// Login
app.post('/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return sendResponse(res, "All fields required", null, 400);
    }

    const validEmail = "admin@gmail.com";
    const validPassword = "1234";

    if (email === validEmail && password === validPassword) {
        return sendResponse(res, "Login Success");
    } else {
        return sendResponse(res, "Invalid Credentials", null, 401);
    }
});

// ----------------------
// Start Server
// ----------------------
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});