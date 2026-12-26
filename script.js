
/* ======================================
   PORTFOLIO WEBSITE JAVASCRIPT
====================================== */

document.addEventListener("DOMContentLoaded", function () {

    // AUTOMATIC FOOTER YEAR

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // MOBILE NAVIGATION

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("open");

            const isOpen = navLinks.classList.contains("open");

            menuToggle.textContent = isOpen ? "✕" : "☰";
            menuToggle.setAttribute("aria-expanded", isOpen);

        });

        // CLOSE MENU AFTER CLICKING A LINK

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("open");

                menuToggle.textContent = "☰";
                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

    }


    // DARK AND LIGHT THEME

    const themeToggle = document.getElementById("themeToggle");

    if (themeToggle) {

        themeToggle.addEventListener("click", function () {

            document.body.classList.toggle("light-theme");

            const lightMode =
                document.body.classList.contains("light-theme");

            themeToggle.textContent = lightMode ? "☀" : "☾";

        });

    }


    // PROFILE IMAGE ERROR CHECK

    const profileImage = document.querySelector(".profile-photo");

    if (profileImage) {

        profileImage.addEventListener("error", function () {

            console.error(
                "Profile image not found. Check images/profile-Photoroom.png"
            );

        });

        profileImage.addEventListener("load", function () {

            console.log("Profile image loaded successfully.");

        });

    }


    // SCROLL REVEAL ANIMATIONS

    const revealElements = document.querySelectorAll(
        ".section, .project-card, .skill-card, .info-card"
    );

    if ("IntersectionObserver" in window) {

        revealElements.forEach(function (element) {
            element.classList.add("reveal");
        });

        const observer = new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(function (element) {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });

    }


    // ACTIVE NAVIGATION LINK

    const sections = document.querySelectorAll("main section[id]");
    const navigationLinks = document.querySelectorAll(
        ".nav-links a"
    );

    if ("IntersectionObserver" in window) {

        const navObserver = new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        navigationLinks.forEach(function (link) {

                            link.classList.remove("active");

                            if (
                                link.getAttribute("href") ===
                                "#" + entry.target.id
                            ) {
                                link.classList.add("active");
                            }

                        });

                    }

                });

            },
            {
                rootMargin: "-25% 0px -65% 0px"
            }
        );

        sections.forEach(function (section) {
            navObserver.observe(section);
        });

    }

});
