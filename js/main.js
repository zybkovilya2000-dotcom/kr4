// js/main.js

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. ИНИЦИАЛИЗАЦИЯ КОРЗИНЫ
  // ==========================================
  // Обновляем счетчик товаров в шапке при загрузке любой страницы
  if (window.Cart) {
    Cart.updateBadges();
  }

  // ==========================================
  // 2. ТЁМНАЯ / СВЕТЛАЯ ТЕМА
  // ==========================================
  const themeToggle = document.querySelector('#theme-toggle');
  
  if (themeToggle) {
    // Восстанавливаем сохраненную тему из localStorage
    const savedTheme = localStorage.getItem('kr4_theme');
    if (savedTheme === 'light') {
      document.body.classList.add('light-theme');
    }

    // Обработчик клика по кнопке
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('light-theme');
      const isLight = document.body.classList.contains('light-theme');
      // Сохраняем выбор пользователя
      localStorage.setItem('kr4_theme', isLight ? 'light' : 'dark');
    });
  }

  // ==========================================
  // 3. МОДАЛЬНОЕ ОКНО И ФОРМА (Главная страница)
  // ==========================================
  const orderDialog = document.getElementById('order-dialog');
  const closeDialogButton = document.getElementById('close-order-dialog');
  const selectedProductInput = document.getElementById('selected-product');
  const successMessage = document.getElementById('success-message');

  // Ищем кнопки "Заказать", которые есть в статичном HTML на главной странице.
  // Кнопки, которые генерируются в каталоге через JS, обрабатываются в catalog.js
  // (они сразу добавляют товар в корзину).
  const staticOrderButtons = document.querySelectorAll('.product-card__button');

  if (orderDialog && staticOrderButtons.length > 0 && selectedProductInput) {
    staticOrderButtons.forEach((button) => {
      // Проверяем, что это кнопка именно со статичной страницы (например, из блока #popular)
      if (button.closest('#popular')) {
        button.addEventListener('click', () => {
          selectedProductInput.value = button.dataset.product || 'Товар';
          orderDialog.showModal();
        });
      }
    });
  }

  // Закрытие модального окна
  if (closeDialogButton && orderDialog) {
    closeDialogButton.addEventListener('click', () => {
      orderDialog.close();
    });
  }

  // ==========================================
  // 4. ВАЛИДАЦИЯ ФОРМЫ ЗАЯВКИ
  // ==========================================
  const orderForm = document.getElementById('order-form');

  if (orderForm && successMessage) {
    orderForm.addEventListener('submit', (event) => {
      // Отменяем стандартную отправку формы
      event.preventDefault();

      // Сбрасываем предыдущие признаки ошибок
      const formElements = Array.from(orderForm.elements);
      formElements.forEach((element) => {
        if (element.willValidate) {
          element.removeAttribute('aria-invalid');
        }
      });

      // Проверяем встроенные HTML-ограничения (required, pattern, type="email" и т.д.)
      if (!orderForm.checkValidity()) {
        formElements.forEach((element) => {
          if (element.willValidate && !element.checkValidity()) {
            element.setAttribute('aria-invalid', 'true');
          }
        });

        // Показываем стандартные сообщения браузера рядом с полями
        orderForm.reportValidity();
        return;
      }

      // Если всё ок — показываем сообщение об успехе
      successMessage.hidden = false;

      // Очищаем форму и скрываем сообщение через 3 секунды
      orderForm.reset();
      if (orderDialog) orderDialog.close();

      setTimeout(() => {
        successMessage.hidden = true;
      }, 3000);
    });
  }
});



document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('theme-toggle');
  const root = document.documentElement;

  // 1. Загружаем сохранённую тему при старте
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    root.setAttribute('data-theme', 'dark');
  }

  // 2. Обработчик кнопки
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = root.getAttribute('data-theme') === 'dark';

      if (isDark) {
        root.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
      } else {
        root.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
      }
    });
  }
});