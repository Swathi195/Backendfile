const User = require('../Models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const authController = require('../Controllers/authController');
// POST /api/auth/register
exports.registerUser = async (req, res) => {
const { name, email, password } = req.body;

const existingUser = await User.findOne({ email });
if (existingUser) return res.status(400).json({ msg: 'User already exists' });

const hashedPassword = await bcrypt.hash(password, 10);
const newUser = new User({ name, email, password: hashedPassword });
await newUser.save();
res.status(201).json({ msg: 'User registered successfully' });

}

// POST /api/auth/login
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log('Login Attempt:', email, password);

    const user = await User.findOne({ email });
    if (!user) {
      console.log('User not found in DB');
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    console.log('User found:', user);

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log('Password does not match');
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
    console.log('Token created:', token);
    res.json({ token });

  } catch (error) {
    console.error('Login error:', error.message);
    res.status(500).json({ error: 'Server Error' });
  }
};
