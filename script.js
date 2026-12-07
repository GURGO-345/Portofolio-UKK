
// =====================================
// 1. NAVBAR SCROLL EFFECT
// =====================================

const header = document.querySelector("header");

window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});


// =====================================
// 2. ACTIVE NAVIGATION
// =====================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {

    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });

});


// =====================================
// 3. SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(
    ".hero-content, .about-intro, .personality, .focus-card, .vision, .skill-card, .contact-card"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// =====================================
// 4. BACK TO TOP BUTTON
// =====================================

const backToTop = document.createElement("button");

backToTop.innerHTML = "↑";
backToTop.className = "back-to-top";
backToTop.setAttribute("aria-label", "Kembali ke atas");

document.body.appendChild(backToTop);

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {
        backToTop.classList.add("visible");
    } else {
        backToTop.classList.remove("visible");
    }

});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// =====================================
// 5. CONSOLE MESSAGE
// =====================================

console.log("EKA PORTFOLIO - WEBSITE READY!");

// =====================================
// 6. VALORANT OPENING SCREEN
// =====================================

const introScreen = document.getElementById("introScreen");
const enterButton = document.getElementById("enterButton");
const backgroundMusic = document.getElementById("backgroundMusic");

// Periksa apakah opening sudah pernah dibuka
// dalam sesi browser ini

if (sessionStorage.getItem("portfolioEntered") === "true") {

    introScreen.classList.add("hide-intro");
    document.body.style.overflow = "";

} else {

    // Kunci scroll selama opening tampil
    document.body.style.overflow = "hidden";

    // Mulai dari halaman HOME
    window.scrollTo(0, 0);

}

// Tombol PRESS TO ENTER

enterButton.addEventListener("click", function () {

    // Cegah tombol diklik berkali-kali
    enterButton.disabled = true;

    // Simpan status masuk
    sessionStorage.setItem("portfolioEntered", "true");

    // Putar musik instrumental
    backgroundMusic.volume = 0.25;

    backgroundMusic.play().catch(error => {
        console.log("Musik tidak dapat diputar:", error);
    });

    // Hilangkan opening screen
    introScreen.classList.add("hide-intro");

    // Aktifkan kembali scroll setelah animasi
    setTimeout(function () {
        document.body.style.overflow = "";
    }, 1000);

    // Kembali ke bagian HOME
    history.replaceState(null, "", window.location.pathname + window.location.search);

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// =====================================
// 7. MUSIC CONTROL
// =====================================

const musicToggle = document.getElementById("musicToggle");
const musicPanel = document.getElementById("musicPanel");
const volumeSlider = document.getElementById("volumeSlider");
const volumeValue = document.getElementById("volumeValue");
const muteButton = document.getElementById("muteButton");

// Buka dan tutup panel musik

musicToggle.addEventListener("click", function () {
    musicPanel.classList.toggle("active");
});

// Atur volume musik

volumeSlider.addEventListener("input", function () {

    const volume = Number(volumeSlider.value);

    backgroundMusic.volume = volume / 100;
    backgroundMusic.muted = false;

    volumeValue.textContent = volume + "%";
    muteButton.textContent = "MUTE MUSIC";

});

// Mute dan Unmute

muteButton.addEventListener("click", function () {

    backgroundMusic.muted = !backgroundMusic.muted;

    if (backgroundMusic.muted) {
        muteButton.textContent = "UNMUTE MUSIC";
    } else {
        muteButton.textContent = "MUTE MUSIC";
    }

});
