const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a");
const reservationForm = document.getElementById("reservation-form");
const formMessage = document.getElementById("form-message");
const dateField = document.querySelector('input[name="date"]');

if (dateField) {
  dateField.min = new Date().toISOString().split("T")[0];
}

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    siteNav?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

if (reservationForm && formMessage) {
  reservationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(reservationForm);
    const name = formData.get("name");
    const date = formData.get("date");
    const time = formData.get("time");

    formMessage.textContent = `Thank you, ${name}. Your table request for ${date} at ${time} has been received.`;
    reservationForm.reset();

    if (dateField) {
      dateField.min = new Date().toISOString().split("T")[0];
    }
  });
}
