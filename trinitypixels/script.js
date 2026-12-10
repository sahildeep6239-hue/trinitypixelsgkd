
"use strict";

/* ========================================
   1. CINEMATIC LOADER
======================================== */

document.body.classList.add("loading");

window.addEventListener("load", function () {

    const loader = document.querySelector(".loader");

    setTimeout(function () {

        loader.classList.add("hide");

        document.body.classList.remove("loading");

    }, 2200);

});


/* ========================================
   2. CUSTOM CURSOR
======================================== */

const cursor = document.querySelector(".cursor");
const cursorRing = document.querySelector(".cursor-ring");

let mouseX = 0;
let mouseY = 0;

let ringX = 0;
let ringY = 0;

if (window.matchMedia("(pointer: fine)").matches) {

    window.addEventListener("mousemove", function (event) {

        mouseX = event.clientX;
        mouseY = event.clientY;

        cursor.style.left = mouseX + "px";
        cursor.style.top = mouseY + "px";

    });

    function animateCursor() {

        ringX += (mouseX - ringX) * 0.12;
        ringY += (mouseY - ringY) * 0.12;

        cursorRing.style.left = ringX + "px";
        cursorRing.style.top = ringY + "px";

        requestAnimationFrame(animateCursor);

    }

    animateCursor();

}


/* ========================================
   3. SCROLL REVEAL ANIMATION
======================================== */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(

    function (entries, observer) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    }

);

revealElements.forEach(function (element) {

    revealObserver.observe(element);

});


/* ========================================
   4. MOBILE NAVIGATION
======================================== */

function toggleMenu() {

    const navMenu = document.getElementById("navMenu");

    navMenu.classList.toggle("open");

}

document.querySelectorAll("#navMenu a").forEach(function (link) {

    link.addEventListener("click", function () {

        document.getElementById("navMenu")
            .classList.remove("open");

    });

});


/* ========================================
   5. PARTICLE BACKGROUND
======================================== */

const canvas = document.getElementById("particles");

const ctx = canvas.getContext("2d");

let particles = [];

let particleCount = 70;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    particleCount = Math.min(
        70,
        Math.floor(window.innerWidth / 15)
    );

    createParticles();

}

class Particle {

    constructor() {

        this.x = Math.random() * canvas.width;

        this.y = Math.random() * canvas.height;

        this.size = Math.random() * 2 + 0.5;

        this.speedX = (Math.random() - 0.5) * 0.3;

        this.speedY = (Math.random() - 0.5) * 0.3;

        this.opacity = Math.random() * 0.5 + 0.2;

    }

    update() {

        if (reducedMotion) return;

        this.x += this.speedX;

        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;

        if (this.x < 0) this.x = canvas.width;

        if (this.y > canvas.height) this.y = 0;

        if (this.y < 0) this.y = canvas.height;

    }

    draw() {

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(190, 120, 240, ${this.opacity})`;

        ctx.fill();

    }

}

function createParticles() {

    particles = [];

    for (let i = 0; i < particleCount; i++) {

        particles.push(new Particle());

    }

}

function animateParticles() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    particles.forEach(function (particle) {

        particle.update();

        particle.draw();

    });

    requestAnimationFrame(animateParticles);

}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();

animateParticles();


/* ========================================
   6. PROJECT FLIP FOR TOUCH DEVICES
======================================== */

document.querySelectorAll(".project-card").forEach(function (card) {

    card.addEventListener("click", function () {

        if (window.matchMedia("(hover: none)").matches) {

            const visual = card.querySelector(".project-visual");

            visual.style.transform =
                visual.style.transform === "rotateY(180deg)"
                    ? ""
                    : "rotateY(180deg)";

        }

    });

});


/* ========================================
   7. FOUNDER CARD INTERACTION
======================================== */

document.querySelectorAll(".founder-card").forEach(function (card) {

    card.addEventListener("mouseenter", function () {

        const monogram = card.querySelector(".founder-monogram");

        monogram.style.textShadow =
            "0 0 60px #d18aff, 0 0 100px #a855d8";

    });

    card.addEventListener("mouseleave", function () {

        const monogram = card.querySelector(".founder-monogram");

        monogram.style.textShadow =
            "0 0 40px #c16ae9aa";

    });

});


/* ========================================
   8. CONSOLE BRANDING
======================================== */

console.log(
    "%c TRINITY ",
    "background:#281238;color:#e8b6ff;font-size:25px;padding:10px"
);

console.log(
    "Where Creativity Meets Intelligence."
);
