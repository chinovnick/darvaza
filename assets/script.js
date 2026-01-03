document.addEventListener('DOMContentLoaded', function () {
  var filters = document.getElementById('filters');
  var products = Array.from(document.querySelectorAll('.products-grid .product'));

  function applyFilter(tag) {
    products.forEach(function (item) {
      var tags = item.getAttribute('data-tags') || '';
      var match = tag === 'all' || tags.split(' ').includes(tag);
      item.classList.toggle('hidden', !match);
    });
  }

  if (filters) {
    filters.addEventListener('click', function (e) {
      var btn = e.target.closest('button.filter');
      if (!btn) return;
      filters.querySelectorAll('.filter').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      applyFilter(btn.getAttribute('data-filter'));
    });
  }

  // Mobile Menu Toggle
  var menuToggle = document.querySelector('.menu-toggle');
  var mobileMenu = document.querySelector('.mobile-menu');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      mobileMenu.classList.toggle('open');
      // Optional: Animate hamburger icon (can add class to toggle)
    });

    // Close menu when clicking a link
    var mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(function(link) {
      link.addEventListener('click', function() {
        mobileMenu.classList.remove('open');
      });
    });
  }

  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var name = data.get('name');
      var phone = data.get('phone');
      var email = data.get('email') || '';
      var message = data.get('message') || '';
      alert('Təşəkkürlər, ' + name + '! Sifariş sorğunuz alındı. Tezliklə əlaqə saxlayacağıq.');
      form.reset();
    });
  }
});
