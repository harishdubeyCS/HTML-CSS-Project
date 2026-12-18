var swiper = new Swiper(".mySwiper", {
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    });

const hamburger = document.querySelector(".hamburger");
const list = document.querySelector(".navlist");


hamburger.addEventListener('click',  ()=>{

    list.classList.toggle("list-active");
})