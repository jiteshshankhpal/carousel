const slides = document.getElementsByClassName("carousel-items");
let slidePosition = 0;
const totalSlides = slides.length;

console.log(totalSlides);

const previousBtn = document.getElementById("carousel-button-prev");
const autoplayBtn = document.getElementById("carousal-button-autoplay");
const nextBtn = document.getElementById("carousel-button-next");

previousBtn.addEventListener('click', (moveToPreviousSlide));

autoplayBtn.addEventListener('click', (autoPlay))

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
   setInterval(() => {
        nextBtn.click()
   }, 2000);
}



