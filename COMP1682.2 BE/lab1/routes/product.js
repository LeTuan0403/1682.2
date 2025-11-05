// routes/product.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const Product = require('../models/ProductModel');
const Category = require('../models/CategoryModel');
const { isAdmin } = require('../middleware/authMiddleware');

// ----------------------
// MULTER setup for image upload
// ----------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'public/uploads/'),
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// ----------------------
// READ (List + Search + Sort + Filter)
// ----------------------
router.get('/', async (req, res) => {
  try {
    const { q, sort, category } = req.query;
    const filter = {};

    if (q) filter.name = { $regex: q, $options: 'i' };
    if (category) filter.category = category;

    let query = Product.find(filter).populate('category');

    // Sorting
    if (sort === 'name_asc') query = query.sort({ name: 1 });
    if (sort === 'name_desc') query = query.sort({ name: -1 });
    if (sort === 'price_asc') query = query.sort({ price: 1 });
    if (sort === 'price_desc') query = query.sort({ price: -1 });

    const [products, categories] = await Promise.all([
      query.exec(),
      Category.find()
    ]);

    res.render('products/index', {
      title: 'Product List',
      products,
      categories,
      q,
      sort,
      selectedCategory: category,
      user: req.session.user || null // ✅ thêm dòng này
    });
  } catch (error) {
    console.error(error);
    res.render('error', {
      title: 'Server Error',
      message: 'Failed to load products.',
      user: req.session.user || null
    });
  }
});

// ----------------------
// CREATE (form + submit)
// ----------------------
router.get('/add', isAdmin, async (req, res) => {
  const categories = await Category.find();
  res.render('products/add', {
    title: 'Add Product',
    categories,
    user: req.session.user || null
  });
});

router.post('/add', isAdmin, upload.single('image'), async (req, res) => {
  try {
    const { name, brand, price, category } = req.body;
    const image = req.file ? req.file.filename : null;

    if (!name || !brand || !price || !category) {
      const categories = await Category.find();
      return res.render('products/add', {
        error: 'Please fill in all fields',
        categories,
        user: req.session.user || null
      });
    }

    await Product.create({ name, brand, price: parseFloat(price), category, image });
    res.redirect('/products');
  } catch (error) {
    console.error(error);
    res.render('error', {
      title: 'Create Error',
      message: 'Failed to create product.',
      user: req.session.user || null
    });
  }
});

// ----------------------
// UPDATE
// ----------------------
router.get('/edit/:id', isAdmin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('category');
    const categories = await Category.find();
    res.render('products/edit', {
      title: 'Edit Product',
      product,
      categories,
      user: req.session.user || null
    });
  } catch (error) {
    console.error(error);
    res.render('error', {
      title: 'Error',
      message: 'Cannot load edit form.',
      user: req.session.user || null
    });
  }
});

router.post('/edit/:id', isAdmin, upload.single('image'), async (req, res) => {
  try {
    const updateData = {
      name: req.body.name,
      brand: req.body.brand,
      price: parseFloat(req.body.price),
      category: req.body.category
    };
    if (req.file) updateData.image = req.file.filename;

    await Product.findByIdAndUpdate(req.params.id, updateData);
    res.redirect('/products');
  } catch (error) {
    console.error(error);
    res.render('error', {
      title: 'Update Error',
      message: 'Failed to update product.',
      user: req.session.user || null
    });
  }
});

// ----------------------
// DELETE
// ----------------------
router.get('/delete/:id', isAdmin, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.redirect('/products');
  } catch (error) {
    console.error(error);
    res.render('error', {
      title: 'Delete Error',
      message: 'Failed to delete product.',
      user: req.session.user || null
    });
  }
});

module.exports = router;
