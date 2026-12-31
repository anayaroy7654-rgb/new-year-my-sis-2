const pages = document.getElementById("pages");
const stars = document.getElementById("stars");
const openButton = document.getElementById("openButton");
const letterScreen = document.querySelector(".letter-screen");
const letterAudio = document.getElementById("letterAudio");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

for (let i = 0; i < 100; i++) {
    const star = document.createElement("span");

    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    star.style.animationDuration = (2 + Math.random() * 3) + "s";

    stars.appendChild(star);
}

openButton.addEventListener("click", () => {
    pages.classList.add("next");
    letterScreen.scrollTop = 0;
    letterAudio.play().catch((error) => {
        console.error("Letter music could not be played.", error);
    });
});

function createDecoration() {
    if (reduceMotion.matches) {
        return;
    }

    const item = document.createElement("span");

    item.className = "floating-decoration";
    item.textContent = Math.random() > 0.5 ? "♡" : "✦";

    item.style.position = "absolute";
    item.style.left = Math.random() * 100 + "%";
    item.style.bottom = "-20px";
    item.style.color = "#e8c68d";
    item.style.fontSize = (12 + Math.random() * 12) + "px";
    item.style.animation = "decorationFloat 8s linear forwards";

    stars.appendChild(item);

    setTimeout(() => item.remove(), 8000);
}

const style = document.createElement("style");

style.textContent = `
@keyframes decorationFloat {
    0% {
        transform: translateY(0) rotate(0);
        opacity: 0;
    }
    15% {
        opacity: .8;
    }
    100% {
        transform: translateY(-100vh) rotate(180deg);
        opacity: 0;
    }
}`;

document.head.appendChild(style);

if (!reduceMotion.matches) {
    setInterval(createDecoration, 1200);
}
