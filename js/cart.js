// js/cart.js
const Cart = (() => {
  const KEY = 'kr4_cart';
  const PROMO_KEY = 'kr4_promo';
  let items = Storage.get(KEY, []); // [{ id, quantity }]
  let activePromo = Storage.get(PROMO_KEY, ''); // 'SALE' или ''

  function persist() { 
    Storage.set(KEY, items); 
    Storage.set(PROMO_KEY, activePromo);
  }

  function getItems() { return items.slice(); }

  function getCount() {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }

  function getSubtotal() {
    return items.reduce((sum, item) => {
      const product = products.find(p => p.id === item.id);
      return product ? sum + (product.price * item.quantity) : sum;
    }, 0);
  }

  function getDiscount() {
    if (activePromo === 'SALE') {
      return getSubtotal() * 0.1; // Скидка 10%
    }
    return 0;
  }

  function getTotal() {
    return getSubtotal() - getDiscount();
  }

  function getActivePromo() {
    return activePromo;
  }

  function applyPromo(code) {
    const normalized = String(code).trim().toUpperCase();
    if (normalized === 'SALE') {
      activePromo = 'SALE';
      persist();
      updateBadges();
      return { success: true, message: 'Промокод применен! Скидка 10%.' };
    }
    activePromo = '';
    persist();
    updateBadges();
    return { success: false, message: 'Неверный промокод.' };
  }

  function add(id, qty = 1) {
    const existing = items.find(item => item.id === id);
    if (existing) {
      existing.quantity += qty;
    } else {
      items.push({ id, quantity: qty });
    }
    persist();
    updateBadges();
  }

  function remove(id) {
    items = items.filter(item => item.id !== id);
    persist();
    updateBadges();
  }

  function clear() {
    items = [];
    activePromo = '';
    persist();
    updateBadges();
  }

  function updateBadges() {
    const count = getCount();
    const badges = document.querySelectorAll('[data-cart-count]');
    badges.forEach(el => el.textContent = String(count));
  }

  return { 
    getItems, getCount, getSubtotal, getDiscount, getTotal, 
    getActivePromo, applyPromo, add, remove, clear, updateBadges 
  };
})();