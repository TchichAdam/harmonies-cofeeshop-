let index = 0;
const slides = document.querySelectorAll(".slide");

function nextSlide() {
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
}

setInterval(nextSlide, 3000);
