// Mobile Menu
const toggle = document.getElementById("menu-toggle");
const nav = document.querySelector(".nav-links");

if (toggle) {
    toggle.addEventListener("click", () => {
        nav.classList.toggle("active");
    });
}

// Form Validation
const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();

        if (name === "" || email === "") {
            alert("Name and Email are required!");
        } else {
            alert("Form submitted successfully!");
        }
    });
}