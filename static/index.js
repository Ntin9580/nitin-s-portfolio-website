document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll(".faq-toggle").forEach((button) => {

        button.addEventListener("click", () => {

            const faqItem = button.closest(".faq-item");

            const answer = faqItem.querySelector(".faq-answer");

            const isOpen = button.getAttribute("aria-expanded") === "true";

button.setAttribute("aria-expanded", !isOpen);

if (isOpen) {
    answer.style.maxHeight = "0px";
    button.textContent = "+";
} else {
    answer.style.maxHeight = answer.scrollHeight + "px";
    button.textContent = "−";
}

        });

    });

});


document.addEventListener("DOMContentLoaded", () => {

    const navbar = document.querySelector("#navbar");
    const menuToggle = document.querySelector("#menuToggle");
    const navLinks = document.querySelector("#navLinks");

    if (!navbar || !menuToggle || !navLinks) return;

    // Open and close menu
    menuToggle.addEventListener("click", () => {

        const isOpen = navbar.classList.toggle("menu-open");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });

    // Close menu after clicking any navigation link
    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navbar.classList.remove("menu-open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Open navigation");

        });

    });

});


document.addEventListener('DOMContentLoaded', () => {

    const revealElements = document.querySelectorAll('.card, .section4box, .articlecontent, .sec3box, .sec4box, .faq-item, .pcard, .Capabilities, .sec6box2-line, .article-paragraph, .article-heading, .article-list');

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add('is-visible');

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.1
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

});


document.addEventListener('DOMContentLoaded', () => {

    const revealElements = document.querySelectorAll('.heroboximage, .sec1, .sec1image, .pcardimg');

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add('active');

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.1
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

});