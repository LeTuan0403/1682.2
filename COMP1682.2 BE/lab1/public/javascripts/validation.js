// public/scripts/validation.js

// ✅ Validate form thêm/sửa sản phẩm
function validateProductForm() {
  const name = document.getElementById('name');
  const brand = document.getElementById('brand');
  const price = document.getElementById('price');
  const category = document.getElementById('category');

  if (!name.value.trim() || !brand.value.trim() || !price.value || !category.value) {
    M.toast({ html: 'Please fill in all fields.', classes: 'red' });
    return false;
  }

  if (parseFloat(price.value) <= 0) {
    M.toast({ html: 'Price must be greater than 0.', classes: 'red' });
    return false;
  }

  return true;
}

// ✅ Validate register form
function validateRegisterForm() {
  const username = document.getElementById('username');
  const password = document.getElementById('password');

  if (!username.value.trim() || !password.value.trim()) {
    M.toast({ html: 'Username and password are required.', classes: 'red' });
    return false;
  }

  if (password.value.length < 4) {
    M.toast({ html: 'Password must be at least 4 characters long.', classes: 'red' });
    return false;
  }

  return true;
}

// ✅ Validate login form
function validateLoginForm() {
  const username = document.getElementById('username');
  const password = document.getElementById('password');

  if (!username.value.trim() || !password.value.trim()) {
    M.toast({ html: 'Please enter both username and password.', classes: 'red' });
    return false;
  }

  return true;
}
