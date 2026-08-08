// ==========================
// Welcome Message
// ==========================

window.addEventListener("load", function () {
    console.log("🍔 Welcome to Tasty Bites!");
});

// ==========================
// Smooth Fade-in Animation
// ==========================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

});

sections.forEach((section) => {
    observer.observe(section);
});

// ==========================
// Order Button
// ==========================

const orderBtn = document.querySelector(".hero button");

orderBtn.addEventListener("click", function () {

    document
        .getElementById("menu")
        .scrollIntoView({
            behavior: "smooth"
        });

});

// ==========================
// Reserve Button
// ==========================

const reserveBtn = document.querySelector("#contact button");

reserveBtn.addEventListener("click", function () {

    const name =
        document.querySelector('input[type="text"]').value;

    if (name === "") {

        alert("Please enter your name.");

        return;

    }

    alert("🎉 Thank you, " + name + "! Your table reservation request has been received.");

});