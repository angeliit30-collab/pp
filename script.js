document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".nav-links a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.setAttribute("aria-current", "page");
    }
  });

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector("#primary-menu");

  if (menuToggle && menu) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
      menu.classList.toggle("is-open", !isExpanded);
    });

    menu.addEventListener("click", (event) => {
      if (event.target instanceof HTMLAnchorElement) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        menu.classList.remove("is-open");
      }
    });
  }

  const form = document.querySelector("#contact-form");
  if (!form) return;

  const email = form.querySelector("#email");
  const feedback = form.querySelector("#form-feedback");

  email.addEventListener("input", () => {
    email.removeAttribute("aria-invalid");
    feedback.textContent = "";
    feedback.removeAttribute("data-state");
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.textContent = "";
    feedback.removeAttribute("data-state");

    const invalidField = Array.from(form.elements).find((field) => {
      return field instanceof HTMLInputElement ||
        field instanceof HTMLSelectElement ||
        field instanceof HTMLTextAreaElement
        ? !field.checkValidity()
        : false;
    });

    if (invalidField) {
      if (invalidField === email) email.setAttribute("aria-invalid", "true");
      feedback.textContent = invalidField === email
        ? "Please enter a valid email address."
        : "Please complete all fields before sending.";
      invalidField.focus();
      return;
    }

    feedback.dataset.state = "success";
    feedback.textContent = "Thanks! Your details are valid. This demo form does not send or store messages.";
    form.reset();
  });
});
