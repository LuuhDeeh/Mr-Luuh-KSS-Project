document.addEventListener("DOMContentLoaded", function() {

    let currentSlide = 0;

    const slides = document.querySelectorAll('.slide');

    const totalSlides = slides.length;


    function showSlide(index) {

        if (index >= totalSlides) {

            currentSlide = 0;

        } else if (index < 0) {

            currentSlide = totalSlides - 1;

        } else {

            currentSlide = index;

        }
        document.querySelector('.slider').style.transform = `translateX(-${currentSlide * 100}%)`;

    }


    setInterval(function() {

        showSlide(currentSlide + 1);

    }, 3000); // Change image every 5 seconds

});