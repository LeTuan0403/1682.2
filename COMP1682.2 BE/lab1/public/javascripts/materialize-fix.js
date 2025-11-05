// public/scripts/materialize-fix.js

document.addEventListener('DOMContentLoaded', function () {
  // ✅ Khởi tạo dropdown
  const dropdowns = document.querySelectorAll('.dropdown-trigger');
  if (M && M.Dropdown) M.Dropdown.init(dropdowns);

  // ✅ Khởi tạo select box
  const selects = document.querySelectorAll('select');
  if (M && M.FormSelect) M.FormSelect.init(selects);

  // ✅ Khởi tạo parallax (ảnh nền cuộn)
  const parallaxes = document.querySelectorAll('.parallax');
  if (M && M.Parallax) M.Parallax.init(parallaxes);

  // ✅ Khởi tạo sidenav (menu di động)
  const sidenavs = document.querySelectorAll('.sidenav');
  if (M && M.Sidenav) M.Sidenav.init(sidenavs);

  // ✅ Khởi tạo modal
  const modals = document.querySelectorAll('.modal');
  if (M && M.Modal) M.Modal.init(modals);

  console.log('✅ Materialize components initialized');
});
