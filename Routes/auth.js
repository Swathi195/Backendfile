const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../Controllers/authController');
const authMiddleware = require('../middleware/auth');
const { body } = require('express-validator');

router.post('/register', registerUser);
router.post('/login', loginUser);

module.exports = router;
