document.addEventListener('DOMContentLoaded', function () {

  const searchInput = document.getElementById('search');
  const products = document.querySelectorAll('.products-grid .product');

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      const value = this.value.toLowerCase().trim();

      products.forEach(product => {
        const title = product.querySelector('h3').textContent.toLowerCase();
        const tags = product.dataset.tags.toLowerCase();

        if (title.includes(value) || tags.includes(value)) {
          product.classList.remove('hidden');
        } else {
          product.classList.add('hidden');
        }
      });
    });
  }

});