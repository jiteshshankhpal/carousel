const slides = document.getElementsByClassName("carousel-items");
let slidePosition = 0;
const totalSlides = slides.length;
let timeout;

console.log(totalSlides);

const previousBtn = document.getElementById("carousel-button-prev");
const autoplayBtn = document.getElementById("carousel-button-autoplay");
const nextBtn = document.getElementById("carousel-button-next");
const pauseBtn = document.getElementById("carousel-button-pause");

previousBtn.addEventListener('click', (moveToPreviousSlide));

autoplayBtn.addEventListener('click', (autoPlay));

pauseBtn.addEventListener('click', (stopAutoPlay));

nextBtn.addEventListener('click', (moveToNextSlide));

function hideAllSlides() {
    for (let slide of slides) {
        slide.classList.remove('carousel-item-visible');
        slide.classList.add('carousel-item-hidden');
    }
}

function moveToNextSlide() {
    hideAllSlides();

    if(slidePosition === totalSlides - 1) {
        slidePosition = 0;
    }else {
        slidePosition++;
    }

    slides[slidePosition].classList.add('carousel-item-visible');
    slides[slidePosition].classList.remove('carousel-item-hidden');
}

function moveToPreviousSlide() {
    hideAllSlides();

    if (slidePosition === 0) {
        slidePosition = 2;
    } else {
        slidePosition--;
    }

    slides[slidePosition].classList.add('carousel-item-visible');
    slides[slidePosition].classList.remove('carousel-item-hidden');
}

function autoPlay (){
    timeout = setInterval(() => {
        nextBtn.click()
    }, 2000);
}

function stopAutoPlay() {
    clearTimeout(timeout);
}



