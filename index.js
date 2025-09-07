
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db'); // Import the DB connection function

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./Routes/auth'));
app.use('/api/customers', require('./Routes/customers'));

// Start the server
const PORT = process.env.PORT //|| 5000;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
