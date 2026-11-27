/* =========================
   MOBILE MENU
========================= */

const menuBtn =
    document.getElementById("menuBtn");

const navLinks =
    document.querySelector(".nav-links");


menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("show");

});


/* Close mobile menu after clicking */

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

    });

});


/* =========================
   SEARCH
========================= */

const searchInput =
    document.getElementById("searchInput");

const searchBtn =
    document.getElementById("searchBtn");

const searchMessage =
    document.getElementById("searchMessage");


searchBtn.addEventListener("click", function () {

    const searchValue =
        searchInput.value.trim();


    if (searchValue === "") {

        searchMessage.textContent =
            "Please enter an item to search.";

        return;
    }


    searchMessage.textContent =
        "Searching for potential matches for: " +
        searchValue;

});


/* Enter key search */

searchInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        searchBtn.click();

    }

});


/* =========================
   SCROLL REVEAL ANIMATION
========================= */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        },

        {
            threshold: 0.15
        }

    );


revealElements.forEach(function (element) {

    revealObserver.observe(element);

});


/* =========================
   NAVBAR SCROLL EFFECT
========================= */

const navbar =
    document.querySelector(".navbar");


window.addEventListener("scroll", function () {

    if (window.scrollY > 30) {

        navbar.style.background =
            "rgba(5, 9, 13, 0.97)";

    } else {

        navbar.style.background =
            "rgba(5, 9, 13, 0.9)";

    }

});