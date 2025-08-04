// sticky navbar
let lastScrollTop = 0;

$(window).on("scroll", function() {
    let currentScroll = $(this).scrollTop();

    // Show sticky navbar (header-wrapper2) after 650px
    if (currentScroll > 350) {
        $(".header-wrapper2").addClass("scrolled");
    } else {
        $(".header-wrapper2").removeClass("scrolled");
    }

    // Detect scroll direction
    if (currentScroll > lastScrollTop && currentScroll > 50) {
        // Scrolling Down
        $(".header-wrapper").addClass("gone"); // hide first navbar
    } else if (currentScroll < lastScrollTop) {
        // Scrolling Up
        $(".header-wrapper").removeClass("gone"); // show first navbar again
    }

    lastScrollTop = currentScroll;
});


document.addEventListener("DOMContentLoaded", function() {
    const currentPath = window.location.pathname.split("/").pop();

    // Select all nav-item <a> tags from both headers
    const navLinks = document.querySelectorAll('.header-wrapper a.nav-item, .header-wrapper2 a.nav-item');

    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (currentPath === linkPath || (currentPath === '' && linkPath === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});


// mobile view 
$(document).ready(function() {
    $(".hamburger-class").click(function() {
        $(".mobile-navbar").slideToggle();
    });
});


// hero carousel

var owl = $(".hero-slider");
owl.owlCarousel({
    nav: false,
    dots: false,
    items: 1,
    loop: true,
    margin: 10,
    autoplay: false,
    autoplayTimeout: 3500,
    autoplayHoverPause: true,
});
$(".play").on("click", function() {
    owl.trigger("play.owl.autoplay", [1000]);
});
$(".stop").on("click", function() {
    owl.trigger("stop.owl.autoplay");
});


// about page carousel

var owl = $(".about-slider");
owl.owlCarousel({
    nav: false,
    dots: false,
    items: 1,
    loop: true,
    margin: 10,
    autoplay: false,
    autoplayTimeout: 3500,
    autoplayHoverPause: true,
});
$(".play").on("click", function() {
    owl.trigger("play.owl.autoplay", [1000]);
});
$(".stop").on("click", function() {
    owl.trigger("stop.owl.autoplay");
});