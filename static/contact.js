console.log("CONTACT JS LOADED");

const enquiryForm = document.querySelector("#enquiryForm");
const notification = document.querySelector("#notification");
const submitBtn = document.querySelector("#submitBtn");


let notificationTimer;

if (enquiryForm && notification && submitBtn) {
    
    console.log("FORM FOUND:", enquiryForm);
    console.log("NOTIFICATION FOUND:", notification);

    enquiryForm.addEventListener("submit", async (e) => {

        console.log("JAVASCRIPT SUBMIT EVENT FIRED");

        e.preventDefault();

        submitBtn.disabled = true;
        submitBtn.textContent = "Submitting...";

        try {

            const formData = new FormData(enquiryForm);

            const response = await fetch("/contact", {
                method: "POST",
                body: new URLSearchParams(formData)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Submission failed");
            }

            if (result.success) {

                showNotification(result.message, "success");

                enquiryForm.reset();

            } else {

                showNotification(
                    result.message || "Something went wrong.",
                    "error"
                );

            }

        } catch (error) {

            console.error(error);

            showNotification(
                "Unable to submit enquiry. Please try again.",
                "error"
            );

        } finally {

            submitBtn.disabled = false;
            submitBtn.textContent = "Send Enquiry";

        }

    });

}

function showNotification(message, type) {

    clearTimeout(notificationTimer);

    notification.textContent = message;

    notification.hidden = false;

    notification.classList.remove("success", "error");

    notification.classList.add(type);

    notificationTimer = setTimeout(() => {

        notification.classList.remove("success", "error");

        notification.hidden = true;

    }, 4000);

}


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