// js/cart-page.js
document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('#cart-items-container');
  if (!container) return; // Не на странице корзины

  const emptyBlock = document.querySelector('#cart-empty');
  const summaryBlock = document.querySelector('#cart-summary');
  const totalQtyEl = document.querySelector('#cart-total-qty');
  const subtotalEl = document.querySelector('#cart-subtotal');
  const discountLabel = document.querySelector('#cart-discount-label');
  const finalTotalEl = document.querySelector('#cart-final-total');
  const promoInput = document.querySelector('#promo-input');
  const promoBtn = document.querySelector('#apply-promo');
  const promoMsg = document.querySelector('#promo-message');
  const clearBtn = document.querySelector('#clear-cart-btn');
  const checkoutBtn = document.querySelector('#checkout-btn');

  function renderCart() {
    const items = Cart.getItems();
    container.textContent = '';

    if (items.length === 0) {
      emptyBlock.style.display = 'block';
      summaryBlock.style.display = 'none';
      return;
    }

    emptyBlock.style.display = 'none';
    summaryBlock.style.display = 'block';

    // Рендер строк
    const fragment = document.createDocumentFragment();
    items.forEach(item => {
      const product = products.find(p => p.id === item.id);
      if (!product) return;

      const row = document.createElement('div');
      row.className = 'cart-row';
      row.style.cssText = 'display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid var(--color-border);';

      const title = document.createElement('span');
      title.textContent = product.title;
      row.append(title);

      const qty = document.createElement('span');
      qty.textContent = `x ${item.quantity}`;
      row.append(qty);

      const price = document.createElement('span');
      price.textContent = `${product.price * item.quantity} руб.`;
      row.append(price);

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'button';
      removeBtn.style.cssText = 'height: 30px; max-width: 100px; background: var(--color-danger);';
      removeBtn.textContent = 'Удалить';
      removeBtn.addEventListener('click', () => {
        Cart.remove(item.id);
        renderCart();
      });
      row.append(removeBtn);

      fragment.append(row);
    });
    container.append(fragment);

    // Обновление итогов
    totalQtyEl.textContent = String(Cart.getCount());
    subtotalEl.textContent = String(Cart.getSubtotal());
    
    const discount = Cart.getDiscount();
    if (discount > 0) {
      discountLabel.style.display = 'inline';
      finalTotalEl.textContent = String(Cart.getTotal());
    } else {
      discountLabel.style.display = 'none';
      finalTotalEl.textContent = String(Cart.getSubtotal());
    }

    // Восстановление поля промокода
    if (Cart.getActivePromo() === 'SALE') {
      promoInput.value = 'SALE';
      promoMsg.textContent = 'Промокод SALE активен.';
      promoMsg.style.color = 'var(--color-success)';
    }
  }

  // Обработка промокода
  if (promoBtn && promoInput && promoMsg) {
    promoBtn.addEventListener('click', () => {
      const res = Cart.applyPromo(promoInput.value);
      promoMsg.textContent = res.message;
      promoMsg.style.color = res.success ? 'var(--color-success)' : 'var(--color-danger)';
      renderCart();
    });
  }

  // Очистка корзины
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      Cart.clear();
      if (promoInput) promoInput.value = '';
      if (promoMsg) promoMsg.textContent = '';
      renderCart();
    });
  }

  // Имитация оформления заказа
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      Cart.clear();
      if (promoInput) promoInput.value = '';
      if (promoMsg) promoMsg.textContent = '';
      renderCart();
      // Показываем сообщение через alert (или можно сделать блок на странице)
      alert('Заказ успешно оформлен! Спасибо за покупку.');
    });
  }

  renderCart();
});