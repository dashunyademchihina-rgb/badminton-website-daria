const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const factButton = document.getElementById('factButton');
const extraFact = document.getElementById('extraFact');

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeToggle.textContent = document.body.classList.contains('dark') ? '☀' : '☾';
});

menuToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '✕' : '☰';
});

navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

const facts = [
  'Бадмінтон входить до програми літніх Олімпійських ігор з 1992 року.',
  'У бадмінтоні використовують волан, а не м’яч.',
  'Матч може складатися максимум із трьох геймів.'
];
let factIndex = 0;
factButton.addEventListener('click', () => {
  extraFact.textContent = facts[factIndex];
  factIndex = (factIndex + 1) % facts.length;
});
