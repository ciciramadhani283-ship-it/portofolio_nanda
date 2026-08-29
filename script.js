javascript
// ================= MENU MOBILE =================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.querySelector(".nav-menu");

menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("active");
});


// ================= TUTUP MENU =================

const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {
        navMenu.classList.remove("active");
    });

});


// ================= TYPING TEXT =================

const typingElement = document.getElementById("typing");

const textList = [
    "Web Developer",
    "Pelajar RPL",
    "Programmer",
    "Web Designer"
];

let textIndex = 0;
let characterIndex = 0;
let deleting = false;


function typingAnimation() {

    const currentText = textList[textIndex];

    if (!deleting) {

        typingElement.textContent =
            currentText.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentText.length) {

            deleting = true;

            setTimeout(typingAnimation, 1500);

            return;
        }

    } else {

        typingElement.textContent =
            currentText.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {

            deleting = false;

            textIndex++;

            if (textIndex >= textList.length) {
                textIndex = 0;
            }

        }

    }

    setTimeout(
        typingAnimation,
        deleting ? 60 : 100
    );
}

typingAnimation();


// ================= FORM CONTACT =================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    alert(
        "Terima kasih, " +
        name +
        "! Pesan kamu berhasil dikirim."
    );

    contactForm.reset();

});

