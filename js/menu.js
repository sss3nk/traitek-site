document.addEventListener('DOMContentLoaded', function () {
    var menu = document.querySelector('.menu');
    var burger = document.querySelector('.header__burger');
    if (!menu || !burger) return;
  
    function open() {
      menu.classList.add('is-open');
      document.body.classList.add('page--menu-open');
      burger.setAttribute('aria-expanded', 'true');
    }
    function close() {
      menu.classList.remove('is-open');
      document.body.classList.remove('page--menu-open');
      burger.setAttribute('aria-expanded', 'false');
    }
  
    burger.addEventListener('click', function () {
      if (menu.classList.contains('is-open')) {
        close();
      } else {
        open();
      }
    });
  
    // закрытие по клику на оверлей и крестик
    menu.querySelectorAll('[data-menu-close]').forEach(function (el) {
      el.addEventListener('click', close);
    });
  
    // закрытие по Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
  
    // подсветка текущей страницы
    var current = location.pathname.split('/').pop() || 'index.html';
    menu.querySelectorAll('.menu__link').forEach(function (link) {
      if (link.getAttribute('href') === current) {
        link.classList.add('menu__link--active');
      }
    });
  });