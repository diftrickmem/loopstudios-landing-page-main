const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
const hamburgerIcon = document.querySelector('.hamburger');
const closeIcon = document.querySelector('.close');
const body = document.body;

menuToggle.addEventListener('click', () => {
    // Перемикаємо видимість меню
    navMenu.classList.toggle('active');
    navMenu.classList.toggle('hidden');
    
    // Перемикаємо іконки (гамбургер/хрестик)
    hamburgerIcon.classList.toggle('hidden');
    closeIcon.classList.toggle('hidden');
    
    // Блокуємо скрол сторінки
    body.classList.toggle('no-scroll');
});