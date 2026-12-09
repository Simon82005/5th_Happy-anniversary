/*==========================================
 Simon ❤️ Nabina — Happy 6th Anniversary
==========================================*/

const loveLetterText = `Dear Nabina,

Six years ago, our journey began, and little did I know that meeting you would become the greatest blessing of my life.

Thank you for every smile, every laugh, every hug, every late-night conversation, and every beautiful memory we've created together.

You have made my life brighter in ways words can never truly describe.

No matter what tomorrow brings... I will always choose you.

Happy 6th Anniversary, my love.

Forever Yours,
Simon ❤️`;

window.addEventListener("load", () => {
    setTimeout(() => {
        const loader = document.getElementById("loadingScreen");
        loader.style.opacity = "0";
        setTimeout(() => {
            loader.style.display = "none";
        }, 800);
    }, 1800);

    createFireflies();
    createRomanticHearts();
    startRelationshipTimer();
});

/*==========================
Music Control
==========================*/

const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
let isPlaying = false;

musicToggle.addEventListener("click", () => {
    if (isPlaying) {
        music.pause();
        musicToggle.textContent = "🎵 Play Music";
        isPlaying = false;
    } else {
        music.play().then(() => {
            musicToggle.textContent = "🔊 Pause Music";
            isPlaying = true;
        }).catch(() => {});
    }
});

/*==========================
1. Start Story from Intro Heart
==========================*/

const heartButton = document.getElementById("heartButton");
const proposal = document.getElementById("proposalScene");
const speech = document.getElementById("speech");

heartButton.addEventListener("click", () => {
    if (!isPlaying) {
        music.play().then(() => {
            musicToggle.textContent = "🔊 Pause Music";
            isPlaying = true;
        }).catch(() => {});
    }

    burstHearts(25);
    proposal.scrollIntoView({ behavior: "smooth" });

    setTimeout(() => {
        speech.style.display = "block";
    }, 700);
});

/*==========================
2. Playful Proposal Buttons
==========================*/

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
let dodgeCount = 0;

function dodgeNoButton() {
    dodgeCount++;
    if (dodgeCount >= 4) {
        noBtn.textContent = "Okay, YES! ❤️";
        noBtn.classList.remove("btn-secondary");
        noBtn.classList.add("btn-primary");
        noBtn.style.transform = "translate(0, 0)";
        noBtn.onclick = acceptProposal;
        return;
    }
    const randomX = (Math.random() - 0.5) * 180;
    const randomY = (Math.random() - 0.5) * 100;
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
}

noBtn.addEventListener("mouseover", dodgeNoButton);
noBtn.addEventListener("touchstart", (e) => {
    if (dodgeCount < 4) {
        e.preventDefault();
        dodgeNoButton();
    }
});

function acceptProposal() {
    burstHearts(45);
    document.getElementById("wishSection").scrollIntoView({ behavior: "smooth" });
}

yesBtn.addEventListener("click", acceptProposal);

/*==========================
3. Wax Seal Envelope & Typewriter
==========================*/

const openEnvelopeBtn = document.getElementById("openEnvelopeBtn");
const envelopeWrapper = document.getElementById("envelopeWrapper");
const letterCard = document.getElementById("letterCard");
const typewriterEl = document.getElementById("typewriter");
let letterOpened = false;

openEnvelopeBtn.addEventListener("click", () => {
    if (letterOpened) return;
    letterOpened = true;

    burstHearts(30);
    envelopeWrapper.style.opacity = "0";
    envelopeWrapper.style.transform = "scale(0.85)";

    setTimeout(() => {
        envelopeWrapper.classList.add("hidden");
        letterCard.classList.remove("hidden");
        typeLetter(loveLetterText, 0);
    }, 450);
});

function typeLetter(text, index) {
    if (index <= text.length) {
        typewriterEl.innerHTML = text.slice(0, index) + '<span class="cursor"></span>';
        setTimeout(() => typeLetter(text, index + 1), 28);
    } else {
        typewriterEl.innerHTML = text;
    }
}

/*==========================
Navigation Buttons
==========================*/

document.getElementById("toMemoriesBtn").addEventListener("click", () => {
    document.getElementById("memoriesSection").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("toCounterBtn").addEventListener("click", () => {
    document.getElementById("counter").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("toEndingBtn").addEventListener("click", () => {
    burstHearts(40);
    document.getElementById("ending").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("replayBtn").addEventListener("click", () => {
    document.getElementById("intro").scrollIntoView({ behavior: "smooth" });
});

/*==========================
5. Live Relationship Counter
==========================*/

function startRelationshipTimer() {
    const startDate = new Date("2020-12-10T00:00:00");
    const banner = document.getElementById("anniversaryBanner");

    function updateTimer() {
        const now = new Date();

        // Highlight December 10 celebration banner
        if (now.getMonth() === 11 && now.getDate() === 10) {
            banner.style.display = "inline-block";
            banner.textContent = "🎉 Happy 6th Anniversary Today, My Love! 🎉";
        }

        let years = now.getFullYear() - startDate.getFullYear();
        const anniversaryThisYear = new Date(now.getFullYear(), 11, 10);
        if (now < anniversaryThisYear) {
            years--;
        }

        const lastAnniversary = new Date(startDate.getFullYear() + years, 11, 10);
        const diff = now - lastAnniversary;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        document.getElementById("years").textContent = years;
        document.getElementById("days").textContent = days;
        document.getElementById("hours").textContent = String(hours).padStart(2, "0");
        document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
        document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
    }

    updateTimer();
    setInterval(updateTimer, 1000);
}

/*==========================
Fireflies & Heart Effects
==========================*/

function createFireflies() {
    const container = document.getElementById("fireflies");
    for (let i = 0; i < 22; i++) {
        const fly = document.createElement("div");
        fly.className = "firefly";
        fly.style.left = Math.random() * 100 + "%";
        fly.style.bottom = (130 + Math.random() * 260) + "px";
        fly.style.animationDelay = (Math.random() * 5) + "s";
        fly.style.animationDuration = (4 + Math.random() * 4) + "s";
        container.appendChild(fly);
    }
}

function createRomanticHearts() {
    setInterval(() => {
        const heart = document.createElement("div");
        heart.innerHTML = Math.random() > 0.3 ? "❤️" : "✨";
        heart.style.position = "fixed";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.bottom = "-40px";
        heart.style.fontSize = (18 + Math.random() * 22) + "px";
        heart.style.zIndex = "999";
        heart.style.pointerEvents = "none";
        heart.style.transition = "transform 8s linear, opacity 8s linear";
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.style.transform = "translateY(-120vh)";
            heart.style.opacity = "0";
        }, 50);

        setTimeout(() => {
            heart.remove();
        }, 8500);
    }, 550);
}

function burstHearts(count) {
    const emojis = ["❤️", "💖", "✨", "🌹", "💕"];
    for (let i = 0; i < count; i++) {
        const heart = document.createElement("div");
        heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        heart.style.position = "fixed";
        heart.style.left = "50%";
        heart.style.top = "50%";
        heart.style.fontSize = (20 + Math.random() * 20) + "px";
        heart.style.zIndex = "9999";
        heart.style.pointerEvents = "none";
        heart.style.transition = "transform 1.4s ease-out, opacity 1.4s ease-out";
        document.body.appendChild(heart);

        const angle = Math.random() * Math.PI * 2;
        const distance = 100 + Math.random() * 280;
        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance;

        setTimeout(() => {
            heart.style.transform = `translate(${dx}px, ${dy}px) scale(1.3)`;
            heart.style.opacity = "0";
        }, 20);

        setTimeout(() => {
            heart.remove();
        }, 1500);
    }
}
