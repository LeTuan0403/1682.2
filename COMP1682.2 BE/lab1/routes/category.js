const express = require('express');
const router = express.Router();
const Category = require('../models/CategoryModel');
const { isAdmin } = require('../middleware/authMiddleware');

// READ
router.get('/', async (req, res) => {
  const categories = await Category.find();
  res.render('categories/index', { title: 'Category List', categories });
});

// CREATE (Admin only)
router.get('/add', isAdmin, (req, res) => {
  res.render('categories/add', { title: 'Add Category' });
});

router.post('/add', isAdmin, async (req, res) => {
  try {
    await Category.create(req.body);
    res.redirect('/categories');
  } catch (err) {
    console.error(err);
    res.render('error', { title: 'Error', message: 'Failed to create category.' });
  }
});

// EDIT (Admin only)
router.get('/edit/:id', isAdmin, async (req, res) => {
  const category = await Category.findById(req.params.id);
  res.render('categories/edit', { title: 'Edit Category', category });
});

router.post('/edit/:id', isAdmin, async (req, res) => {
  await Category.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/categories');
});

// DELETE (Admin only)
router.get('/delete/:id', isAdmin, async (req, res) => {
  await Category.findByIdAndDelete(req.params.id);
  res.redirect('/categories');
});

module.exports = router;
