const fs = require('fs');
const path = require('path');

const usersFilePath = path.join(__dirname, '../data/users.json');

// Helper to read users
const getUsers = () => {
    const data = fs.readFileSync(usersFilePath, 'utf8');
    return JSON.parse(data);
};

// Helper to write users
const saveUsers = (users) => {
    fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
};

// @desc    Register a new user
// @route   POST /api/users/register
// @access  Public
const registerUser = (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        res.status(400);
        throw new Error('Please include all fields');
    }

    const users = getUsers();

    // Check if user exists
    const userExists = users.find((user) => user.email === email);

    if (userExists) {
        return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
    const newUser = {
        id: Date.now().toString(),
        name,
        email,
        password, // In a real app, hash this!
        role: email.includes('admin') ? 'superadmin' : 'user'
    };

    users.push(newUser);
    saveUsers(users);

    if (newUser) {
        res.status(201).json({
            _id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            role: newUser.role,
            token: 'mock_token_' + newUser.id // Mock token
        });
    } else {
        res.status(400).json({ message: 'Invalid user data' });
    }
};

// @desc    Login user
// @route   POST /api/users/login
// @access  Public
const loginUser = (req, res) => {
    const { email, password } = req.body;

    const users = getUsers();
    const user = users.find((user) => user.email === email);

    if (user && user.password === password) {
        res.json({
            _id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: 'mock_token_' + user.id
        });
    } else {
        res.status(401).json({ message: 'Invalid credentials' });
    }
};

module.exports = {
    registerUser,
    loginUser,
};
