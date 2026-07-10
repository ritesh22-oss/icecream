/* =========================
   PAGE HANDLING
========================= */

const screens = document.querySelectorAll(".screen");




function showPage(pageId) {

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");
}


       

;


/* =========================
   TYPEWRITER EFFECT
========================= */

function typeWriter(text, element, speed = 50, callback = null) {

    element.innerHTML = "";

    let i = 0;

    const typing = setInterval(() => {

        if (i < text.length) {

            element.innerHTML += text.charAt(i);
            i++;

        } else {

            clearInterval(typing);

            if (callback) {
                callback();
            }
        }

    }, speed);
}

/* =========================
   INTRO ANIMATION
========================= */

window.addEventListener("load", () => {

    const introText = document.getElementById("introText");

    const introMessage =
        "Life is full of unexpected things...\n\nAnd somehow, you became one of my favorite unexpected things.\n\nThank you for being part of my story. ❤️";

    typeWriter(
        introMessage,
        introText,
        45,
        () => {

            
                setTimeout(() => {

                    originalShowPage("proposalPage");
                
                }, 2500);
        }
    );

});

/* =========================
   STORY PAGE
========================= */

const originalShowPage = showPage;

showPage = function(pageId) {

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    if (pageId === "storyPage") {

        const storyText =
            "I don't know if this is the perfect time or not...\n\nBut this is my little way of asking something I've wanted to ask for a while.\n\nSo before I lose my courage...";

        typeWriter(
            storyText,
            document.getElementById("storyText"),
            45,
            () => {

                setTimeout(() => {

                    originalShowPage("proposalPage");

                }, 2500);

            }
        );
    }
};

/* =========================
   NO BUTTON ESCAPE
========================= */

const noBtn = document.getElementById("noBtn");

const funnyMessages = [
    "Nice try 😏",
    "That button is feeling shy.",
    "Still trying?",
    "I spent time making this website 😭",
    "Nope.",
    "You almost got it.",
    "Try again 😂",
    "The button disagrees.",
    "Mission failed.",
    "Not happening."
];

let funnyIndex = 0;

function moveNoButton() {

    const maxX = window.innerWidth - 180;
    const maxY = window.innerHeight - 120;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";

    const funnyText = document.getElementById("funnyText");

    funnyText.innerText =
        funnyMessages[funnyIndex % funnyMessages.length];

    funnyIndex++;
}

if (noBtn) {

    noBtn.addEventListener("mouseover", moveNoButton);

    noBtn.addEventListener("touchstart", (e) => {

        e.preventDefault();
        moveNoButton();

    });
}

/* =========================
   YES BUTTON
========================= */

function acceptProposal() {

    createCelebration();

    setTimeout(() => {

        showPage("successPage");

    }, 1000);
}

/* =========================
   LOVE LETTER
========================= */

function toggleLetter() {

    const letter =
        document.getElementById("loveLetter");

    if (letter.style.display === "block") {

        letter.style.display = "none";

    } else {

        letter.style.display = "block";
    }
}




/* =========================
   REPLAY JOURNEY
========================= */

function restartJourney() {

    location.reload();
}

/* =========================
   FLOATING HEARTS
========================= */

function createFloatingHeart() {

    const container =
        document.querySelector(".hearts-container");

    const heart =
        document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        Math.random() * 20 + 15 + "px";

    heart.style.animationDuration =
        Math.random() * 5 + 5 + "s";

    container.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 10000);
}

setInterval(createFloatingHeart, 350);

/* =========================
   CELEBRATION EFFECT
========================= */

function createCelebration() {

    for (let i = 0; i < 120; i++) {

        const heart =
            document.createElement("div");

        heart.innerHTML = ["❤️","✨","💖","💕"][Math.floor(Math.random() * 4)];

        heart.style.position = "fixed";

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.top = "-50px";

        heart.style.fontSize =
            Math.random() * 20 + 15 + "px";

        heart.style.pointerEvents = "none";

        heart.style.zIndex = "9999";

        document.body.appendChild(heart);

        const duration =
            Math.random() * 2000 + 2000;

        heart.animate(
            [
                {
                    transform:
                        "translateY(0) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform:
                        `translateY(${window.innerHeight + 100}px) rotate(720deg)`,
                    opacity: 0
                }
            ],
            {
                duration: duration,
                easing: "ease-out"
            }
        );

        setTimeout(() => {

            heart.remove();

        }, duration);
    }
}

/* =========================
   PREVENT DOUBLE TAP ZOOM
========================= */

let lastTouchEnd = 0;

document.addEventListener(
    "touchend",
    function(event) {

        const now = (new Date()).getTime();

        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }

        lastTouchEnd = now;

    },
    false
);