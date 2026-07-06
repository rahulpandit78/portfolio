// ===============================================
// PORTFOLIO SCRIPT
// ===============================================

document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // Typing Animation
    // ==========================================

    const typingElement = document.querySelector(".typing-text");

    const words = [
        "AI Researcher",
        "Machine Learning Engineer",
        "Deep Learning Enthusiast",
        "Full Stack Developer"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {

        if (!typingElement) return;

        const currentWord = words[wordIndex];

        if (!deleting) {

            typingElement.textContent =
                currentWord.substring(0, charIndex);

            charIndex++;

            if (charIndex > currentWord.length) {

                deleting = true;

                setTimeout(typeEffect, 1500);

                return;

            }

        } else {

            typingElement.textContent =
                currentWord.substring(0, charIndex);

            charIndex--;

            if (charIndex < 0) {

                deleting = false;

                wordIndex++;

                if (wordIndex >= words.length)
                    wordIndex = 0;

                charIndex = 0;

            }

        }

        setTimeout(typeEffect, deleting ? 50 : 90);

    }

    typeEffect();

    // ==========================================
    // Counter Animation
    // ==========================================

    const counters = document.querySelectorAll(".counter");

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(entry => {

            if (!entry.isIntersecting)
                return;

            const counter = entry.target;

            const target =
                parseInt(counter.getAttribute("data-target"));

            let value = 0;

            const increment = Math.ceil(target / 120);

            const timer = setInterval(function () {

                value += increment;

                if (value >= target) {

                    value = target;

                    clearInterval(timer);

                }

                counter.innerText = value;

            }, 20);

            observer.unobserve(counter);

        });

    }, {
        threshold: 0.5
    });

    counters.forEach(counter => {

        observer.observe(counter);

    });

    // ==========================================
    // Navbar Scroll Effect
    // ==========================================

    const navbar =
        document.querySelector(".custom-navbar");

    window.addEventListener("scroll", function () {

        if (!navbar) return;

        if (window.scrollY > 60) {

            navbar.style.background =
                "rgba(33,30,46,0.95)";

            navbar.style.padding = "10px 0";

        } else {

            navbar.style.background =
                "rgba(33,30,46,0.75)";

            navbar.style.padding = "15px 0";

        }

    });

    // ==========================================
    // Scroll To Top
    // ==========================================

    const scrollTopButton =
        document.getElementById("scrollTop");

    window.addEventListener("scroll", function () {

        if (!scrollTopButton)
            return;

        if (window.scrollY > 300) {

            scrollTopButton.classList.add("show");

        } else {

            scrollTopButton.classList.remove("show");

        }

    });

    if (scrollTopButton) {

        scrollTopButton.addEventListener("click", function () {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        });

    }

    // ==========================================
    // Smooth Scroll
    // ==========================================

    document.querySelectorAll('a[href^="#"]')
        .forEach(anchor => {

            anchor.addEventListener("click", function (e) {

                const target =
                    document.querySelector(this.getAttribute("href"));

                if (!target)
                    return;

                e.preventDefault();

                target.scrollIntoView({

                    behavior: "smooth"

                });

            });

        });

    // ==========================================
    // Active Navbar Link
    // ==========================================

    const sections =
        document.querySelectorAll("section");

    const navLinks =
        document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", function () {

        let current = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 120;

            const sectionHeight =
                section.clientHeight;

            if (
                pageYOffset >= sectionTop &&
                pageYOffset < sectionTop + sectionHeight
            ) {

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (
                link.getAttribute("href") === "#" + current
            ) {

                link.classList.add("active");

            }

        });

    });

    // ==========================================
    // Image Hover Effect
    // ==========================================

    const projectCards =
        document.querySelectorAll(".project-card");

    projectCards.forEach(card => {

        card.addEventListener("mouseenter", function () {

            this.style.transform =
                "translateY(-12px)";

        });

        card.addEventListener("mouseleave", function () {

            this.style.transform =
                "translateY(0px)";

        });

    });

    // ==========================================
    // Fade-In Animation
    // ==========================================

    const fadeItems =
        document.querySelectorAll(".glass-card");

    const fadeObserver =
        new IntersectionObserver(function (entries) {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("fade-up");

                }

            });

        }, {

            threshold: 0.2

        });

    fadeItems.forEach(item => {

        fadeObserver.observe(item);

    });

    // ==========================================
    // Console Welcome
    // ==========================================

    console.log("%cWelcome to Rahul's Portfolio",
        "color:#C0B7E8;font-size:20px;font-weight:bold");

    console.log("%cDeveloped using HTML, CSS, Bootstrap & JavaScript",
        "color:#ffffff;font-size:14px");

});