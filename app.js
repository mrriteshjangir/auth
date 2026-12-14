// app.js
const express = require('express');
const connectDB = require('./config/db');
var cors = require('cors');

// routes
const user = require('./routes/api/user');

const app = express();

// Connect Database
connectDB();

// cors
app.use(cors({ origin: true, credentials: true }));

// Init Middleware
app.use(express.json({ extended: false }));

// use Routes
app.use('/api/user', user);

app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    const status = err.code === 'LIMIT_FILE_SIZE' ? 413 : (err.status === 400 ? 400 : 500);
    return res.status(status).json({ error: status < 500 ? 'Invalid request' : 'Internal server error' });
});

const port = process.env.PORT || 5000;

app.listen(port, () => console.log(`Server running on port ${port}`));