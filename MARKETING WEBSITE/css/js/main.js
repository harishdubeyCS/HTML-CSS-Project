const burger = document.getElementById('hamburger');
const list = document.getElementById('list');

burger.addEventListener('click', () => {
    list.classList.toggle('navlist-active');
});
