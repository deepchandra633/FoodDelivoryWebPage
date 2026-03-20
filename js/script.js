// Navbar scroll effect
window.addEventListener("scroll", function () {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.background = "#c81d2e";
        header.style.transition = "0.3s";
    } else {
        header.style.background = "#e23744";
    }
});

// Input typing animation (placeholder effect)
const input = document.querySelector("input");

const texts = [
    "Search for restaurant...",
    "Try Biryani 🍗",
    "Find Pizza 🍕",
    "Search for cuisines...",
];

let index = 0;
let charIndex = 0;

function typeEffect() {
    if (charIndex < texts[index].length) {
        input.setAttribute(
            "placeholder",
            texts[index].substring(0, charIndex + 1)
        );
        charIndex++;
        setTimeout(typeEffect, 60);
    } else {
        setTimeout(() => {
            charIndex = 0;
            index = (index + 1) % texts.length;
            typeEffect();
        }, 1500);
    }
}

typeEffect();

// Fade-in on load
window.onload = () => {
    document.querySelector("main").style.opacity = 0;
    setTimeout(() => {
        document.querySelector("main").style.transition = "1s";
        document.querySelector("main").style.opacity = 1;
    }, 200);
};