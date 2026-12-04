// js/catalog.js
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('#products-grid');
  if (!grid) return; // Если мы не на странице каталога, выходим.

  const searchInput = document.querySelector('#search-input');
  const categorySelect = document.querySelector('#category-select');
  const sortSelect = document.querySelector('#sort-select');
  const counterEl = document.querySelector('#products-count');
  const emptyEl = document.querySelector('#empty-state');
  const resetBtn = document.querySelector('#reset-filters-btn');

  const state = {
    query: '',
    category: 'all',
    sort: 'default'
  };

  function getFilteredProducts() {
    let result = products.slice();

    // Поиск
    if (state.query.trim()) {
      const q = state.query.trim().toLowerCase();
      result = result.filter(p => p.title.toLowerCase().includes(q));
    }

    // Фильтр по категории
    if (state.category !== 'all') {
      result = result.filter(p => p.category === state.category);
    }

    // Сортировка
    if (state.sort === 'price-asc') result.sort((a, b) => a.price - b.price);
    if (state.sort === 'price-desc') result.sort((a, b) => b.price - a.price);
    if (state.sort === 'title-asc') result.sort((a, b) => a.title.localeCompare(b.title));

    return result;
  }

  // Создание карточки (БЕЗ innerHTML для данных!)
  function createProductCard(product) {
    const card = document.createElement('article');
    card.className = 'product-card';

    const img = document.createElement('img');
    img.className = 'photo';
    img.src = product.image;
    img.alt = product.title;
    card.append(img);

    const title = document.createElement('h3');
    title.textContent = product.title; // Безопасный вывод
    card.append(title);

    const desc = document.createElement('p');
    desc.textContent = product.description;
    card.append(desc);

    const price = document.createElement('p');
    price.textContent = `Цена: ${product.price} руб.`;
    card.append(price);

    const btn = document.createElement('button');
    btn.className = 'button product-card__button';
    btn.type = 'button';
    btn.textContent = product.isAvailable ? 'В корзину' : 'Нет в наличии';
    btn.disabled = !product.isAvailable;

    // Делегирование события через data-атрибут
    if (product.isAvailable) {
      btn.addEventListener('click', () => {
        Cart.add(product.id);
        alert(`Товар "${product.title}" добавлен в корзину!`);
      });
    }
    card.append(btn);

    return card;
  }

  function render() {
    const list = getFilteredProducts();
    grid.textContent = ''; // Очистка

    if (counterEl) counterEl.textContent = `Найдено товаров: ${list.length}`;

    if (list.length === 0) {
      if (emptyEl) emptyEl.style.display = 'block';
      return;
    }
    if (emptyEl) emptyEl.style.display = 'none';

    const fragment = document.createDocumentFragment();
    list.forEach(p => fragment.append(createProductCard(p)));
    grid.append(fragment);
  }

  // Слушатели событий
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.query = e.target.value;
      render();
    });
  }

  if (categorySelect) {
    categorySelect.addEventListener('change', (e) => {
      state.category = e.target.value;
      render();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      state.sort = e.target.value;
      render();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.query = ''; state.category = 'all'; state.sort = 'default';
      if (searchInput) searchInput.value = '';
      if (categorySelect) categorySelect.value = 'all';
      if (sortSelect) sortSelect.value = 'default';
      render();
    });
  }

  render(); // Первый запуск
});