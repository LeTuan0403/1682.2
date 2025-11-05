// ----------------------
// Import dependencies
// ----------------------
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');
const session = require('express-session');
const { allowInsecurePrototypeAccess } = require('@handlebars/allow-prototype-access');
const Handlebars = require('handlebars');
const exphbs = require('express-handlebars');
const cors = require('cors');

// ----------------------
// App initialization
// ----------------------
const app = express();

// ----------------------
// Middleware & CORS setup
// ----------------------
var corOptions = {
  origin: 'http://localhost:8000',
  optionsSuccessStatus: 200,
};
app.use(cors(corOptions));

// ----------------------
// Import routes
// ----------------------
const categoryRouter = require('./routes/category');
const productRouter = require('./routes/product');
const authRouter = require('./routes/auth');

// ----------------------
// View engine setup (Handlebars)
// ----------------------
app.engine(
  'hbs',
  exphbs.engine({
    extname: '.hbs',
    defaultLayout: 'layout',
    layoutsDir: path.join(__dirname, 'views'),
    handlebars: allowInsecurePrototypeAccess(Handlebars),
    helpers: {
      eq: (a, b) => a === b,
      ne: (a, b) => a !== b,
      lt: (a, b) => a < b,
      gt: (a, b) => a > b,
      json: (context) => JSON.stringify(context),
    },
  })
);

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// ----------------------
// Middleware
// ----------------------
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// ✅ Session setup
app.use(
  session({
    secret: 'supersecretkey',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false },
  })
);

// ✅ Biến toàn cục cho Handlebars
app.use((req, res, next) => {
  res.locals.session = req.session;
  res.locals.user = req.session.user || null;
  next();
});

// ----------------------
// MongoDB connection
// ----------------------
mongoose
  .connect('mongodb://localhost:27017/web')
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// ----------------------
// Routes
// ----------------------
app.use('/categories', categoryRouter);
app.use('/products', productRouter);
app.use('/auth', authRouter);

// ----------------------
// Home page
// ----------------------
app.get('/', (req, res) => {
  res.render('index', {
    title: 'Home',
    layout: 'home_layout',
    year: new Date().getFullYear(),
    user: req.session.user || null,
  });
});

// ----------------------
// Test API
// ----------------------
app.get('/api', (req, res) => {
  res.json({ message: 'Welcome to the API' });
});

// ----------------------
// Start server
// ----------------------
const PORT = process.env.PORT || 8000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);

module.exports = app;
