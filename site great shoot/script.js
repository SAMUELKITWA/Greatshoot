// RÉCUPÉRATION DES ÉLÉMENTS

const photoSlides = document.querySelectorAll(".photo-slide");

const photoNext = document.querySelector(".photo-next");

const photoPrev = document.querySelector(".photo-prev");

const photoCounter = document.querySelector(".photo-counter");

let photoIndex = 0;

let photoTimer;


// FONCTION DE CHANGEMENT D'IMAGE

function changePhoto(index) {

    photoSlides[photoIndex].classList.remove("active");

    photoIndex = (index + photoSlides.length) % photoSlides.length;

    photoSlides[photoIndex].classList.add("active");

    photoCounter.textContent =
        `0${photoIndex + 1} / 0${photoSlides.length}`;

}


// IMAGE SUIVANTE

photoNext.addEventListener("click", () => {

    changePhoto(photoIndex + 1);

    restartPhotoTimer();

});


// IMAGE PRÉCÉDENTE

photoPrev.addEventListener("click", () => {

    changePhoto(photoIndex - 1);

    restartPhotoTimer();

});


// DÉFILEMENT AUTOMATIQUE

function restartPhotoTimer() {

    clearInterval(photoTimer);

    photoTimer = setInterval(() => {

        changePhoto(photoIndex + 1);

    }, 6000);

}

restartPhotoTimer();


// MENU MOBILE

const headerToggle = document.querySelector(".header-toggle");

const headerMenu = document.querySelector(".header-menu");


headerToggle.addEventListener("click", () => {

    headerMenu.classList.toggle("open");

    const isOpen = headerMenu.classList.contains("open");

    headerToggle.setAttribute("aria-expanded", isOpen);

    headerToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});


// FERMETURE DU MENU

document.querySelectorAll(".header-menu a").forEach(link => {

    link.addEventListener("click", () => {

        headerMenu.classList.remove("open");

        headerToggle.setAttribute("aria-expanded", "false");

        headerToggle.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    });

});
// RÉCUPÉRATION DES IMAGES

const slides = document.querySelectorAll(".slide");

const previous = document.querySelector(".prev");

const next = document.querySelector(".next");

const counter = document.querySelector(".slide-counter");


// POSITION ACTUELLE

let current = 0;

let timer;


// FONCTION POUR CHANGER D'IMAGE

function showSlide(index) {

    slides[current].classList.remove("active");

    current = (index + slides.length) % slides.length;

    slides[current].classList.add("active");

    counter.textContent =
        `0${current + 1} — 0${slides.length}`;

}


// IMAGE SUIVANTE

next.addEventListener("click", function() {

    showSlide(current + 1);

    restartTimer();

});


// IMAGE PRÉCÉDENTE

previous.addEventListener("click", function() {

    showSlide(current - 1);

    restartTimer();

});


// DÉFILEMENT AUTOMATIQUE

function restartTimer() {

    clearInterval(timer);

    timer = setInterval(function() {

        showSlide(current + 1);

    }, 5500);

}


// DÉMARRAGE DU SLIDER

restartTimer();


// MENU RESPONSIVE

const menuButton = document.querySelector(".menu-toggle");

const navbar = document.querySelector(".navbar");


menuButton.addEventListener("click", function() {

    navbar.classList.toggle("open");

    const opened = navbar.classList.contains("open");

    menuButton.setAttribute("aria-expanded", opened);

    menuButton.innerHTML = opened
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});


// FERMETURE DU MENU APRÈS NAVIGATION

const navLinks = document.querySelectorAll(".navbar a");


navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navbar.classList.remove("open");

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    });

});


// ANNÉE AUTOMATIQUE DANS LE FOOTER

document.getElementById("year").textContent =
    new Date().getFullYear();