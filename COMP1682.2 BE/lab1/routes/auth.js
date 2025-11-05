// routes/auth.js
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const User = require('../models/UserModel');

// render register
router.get('/register', (req, res) => {
  res.render('auth/register', { title: 'Register' });
});

// handle register
router.post('/register', async (req, res) => {
  try {
    const { username, password, role } = req.body;
    if (!username || !password) {
      return res.render('auth/register', { error: 'Missing username or password', username });
    }
    // check exists
    const existing = await User.findOne({ username });
    if (existing) return res.render('auth/register', { error: 'Username already exists', username });

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    const user = new User({ username, password: hashed, role: role || 'customer' });
    await user.save();
    res.redirect('/auth/login');
  } catch (err) {
    console.error(err);
    res.render('auth/register', { error: 'Server error' });
  }
});

// render login
router.get('/login', (req, res) => {
  res.render('auth/login', { title: 'Login' });
});

// handle login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user)
      return res.render('auth/login', { error: 'Invalid credentials', username }); // ✅ sửa lại

    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.render('auth/login', { error: 'Invalid credentials', username }); // ✅ sửa lại

    // ✅ init session
    req.session.user = {
      id: user._id,
      username: user.username,
      role: user.role
    };
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.render('auth/login', { error: 'Server error' });
  }
});


// logout
router.get('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) console.error(err);
    res.redirect('/');
  });
});

module.exports = router;
