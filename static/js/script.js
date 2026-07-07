document.addEventListener("DOMContentLoaded", () => {
    initConfetti();
    initBalloons();
    initHamburger();
    initLightbox();
    initCard();
    initEnvelope();
    initScrollReveal();
    initCursorSparkle();
});

/* ─── CONFETTI ─── */
function initConfetti() {
    const colors = ["#ff7eb3", "#ffbf8a", "#6ed4a0", "#b388e0", "#ffe88a", "#7ec8e3", "#f7c5cc"];
    const pieces = ["✦", "✧", "♥", "♦", "●", "✶", "⋆"];

    function create() {
        const el = document.createElement("div");
        el.className = "confetti-piece";
        el.textContent = pieces[Math.floor(Math.random() * pieces.length)];
        el.style.left = Math.random() * 100 + "vw";
        el.style.color = colors[Math.floor(Math.random() * colors.length)];
        el.style.fontSize = Math.random() * 10 + 10 + "px";
        el.style.animationDuration = Math.random() * 3 + 3 + "s";
        el.style.animationDelay = Math.random() * 2 + "s";
        el.style.opacity = Math.random() * 0.5 + 0.4;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 6000);
    }

    setInterval(create, 180);
}

/* ─── BALLOONS ─── */
function initBalloons() {
    const emojis = ["🎈", "🎈", "🎈", "🎈", "🎈", "❤️", "✨", "🎉", "🌟", "💖"];
    const container = document.createElement("div");
    container.className = "balloon-container";

    function create() {
        const el = document.createElement("div");
        el.className = "balloon";
        el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        el.style.left = Math.random() * 100 + "%";
        el.style.fontSize = Math.random() * 1.5 + 2 + "rem";
        el.style.animationDuration = Math.random() * 6 + 10 + "s";
        el.style.animationDelay = Math.random() * 4 + "s";
        container.appendChild(el);
        setTimeout(() => el.remove(), 16000);
    }

    document.body.appendChild(container);
    setInterval(create, 1200);
}

/* ─── HAMBURGER ─── */
function initHamburger() {
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("open");
        });

        document.addEventListener("click", (e) => {
            if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
                navLinks.classList.remove("open");
            }
        });
    }
}

/* ─── LIGHTBOX ─── */
function initLightbox() {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox) return;

    const img = lightbox.querySelector("img");
    const caption = lightbox.querySelector(".caption");
    const closeBtn = lightbox.querySelector(".close");
    const prevBtn = lightbox.querySelector(".prev");
    const nextBtn = lightbox.querySelector(".next");
    let currentIndex = 0;
    let images = [];

    const items = document.querySelectorAll(".gallery-item");
    items.forEach((item, index) => {
        const image = item.querySelector("img");
        images.push({
            src: image.src,
            caption: image.getAttribute("data-caption") || "",
        });

        item.addEventListener("click", () => {
            currentIndex = index;
            openLightbox();
        });
    });

    function openLightbox() {
        if (images.length === 0) return;
        updateLightbox();
        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function updateLightbox() {
        const data = images[currentIndex];
        img.src = data.src;
        caption.textContent = data.caption;
        prevBtn.style.display = images.length > 1 ? "flex" : "none";
        nextBtn.style.display = images.length > 1 ? "flex" : "none";
    }

    function closeLightbox() {
        lightbox.classList.remove("active");
        document.body.style.overflow = "";
    }

    function prevImage() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        updateLightbox();
    }

    function nextImage() {
        currentIndex = (currentIndex + 1) % images.length;
        updateLightbox();
    }

    closeBtn.addEventListener("click", closeLightbox);
    prevBtn.addEventListener("click", prevImage);
    nextBtn.addEventListener("click", nextImage);

    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
        if (!lightbox.classList.contains("active")) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") prevImage();
        if (e.key === "ArrowRight") nextImage();
    });
}

/* ─── ENVELOPE ─── */
function initEnvelope() {
    const envelope = document.querySelector(".envelope");
    const letterContent = document.getElementById("letterContent");

    if (!envelope || !letterContent) return;

    envelope.addEventListener("click", () => {
        envelope.classList.toggle("open");
        setTimeout(() => {
            letterContent.classList.add("visible");
        }, 400);
    });
}

/* ─── BIRTHDAY CARD ─── */
function initCard() {
    const wrapper = document.querySelector(".birthday-card-wrapper");
    if (!wrapper) return;

    const candles = wrapper.querySelectorAll(".candle");
    const wishMsg = wrapper.querySelector(".wish-message");
    let blownCount = 0;

    wrapper.addEventListener("click", () => {
        wrapper.classList.toggle("flipped");
    });

    candles.forEach((candle) => {
        candle.addEventListener("click", (e) => {
            e.stopPropagation();
            if (candle.classList.contains("blown")) return;
            candle.classList.add("blown");
            blownCount++;

            if (blownCount === candles.length) {
                wishMsg.textContent = "🎉 Happy Birthday Juliana! 🎉";
                createMiniConfetti();
            } else {
                const left = candles.length - blownCount;
                wishMsg.textContent = left === 1 ? "1 more to blow!" : `${left} more to blow!`;
            }
        });
    });
}

function createMiniConfetti() {
    const colors = ["#ff7eb3", "#ffbf8a", "#6ed4a0", "#b388e0", "#ffe88a", "#7ec8e3"];
    for (let i = 0; i < 40; i++) {
        const el = document.createElement("div");
        el.style.cssText = `
            position: fixed;
            width: ${Math.random() * 8 + 4}px;
            height: ${Math.random() * 8 + 4}px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: ${Math.random() > 0.5 ? "50%" : "2px"};
            top: 50%;
            left: 50%;
            z-index: 3000;
            pointer-events: none;
            box-shadow: 0 0 6px rgba(255,255,255,0.3);
            animation: confettiFall ${Math.random() * 1.5 + 1}s linear forwards;
            animation-delay: ${Math.random() * 0.4}s;
        `;
        el.style.left = 20 + Math.random() * 60 + "%";
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 3000);
    }
}

/* ─── SCROLL REVEAL ─── */
function initScrollReveal() {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                }
            });
        },
        { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

/* ─── CURSOR SPARKLE ─── */
function initCursorSparkle() {
    const sparkles = ["✨", "💖", "⭐", "🌸", "💕"];

    let throttleTimer = null;

    document.addEventListener("mousemove", (e) => {
        if (throttleTimer) return;
        throttleTimer = setTimeout(() => {
            throttleTimer = null;
        }, 80);

        const el = document.createElement("div");
        el.className = "cursor-sparkle";
        el.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
        el.style.left = e.clientX + "px";
        el.style.top = e.clientY + "px";
        el.style.setProperty("--dx", (Math.random() > 0.5 ? "" : "-") + (Math.random() * 30 + 10) + "px");
        el.style.setProperty("--dy", -(Math.random() * 30 + 10) + "px");
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 800);
    });
}
