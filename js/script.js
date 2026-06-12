const body = document.body;
const themeToggle = document.querySelector(".theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function applyTheme(theme) {
  body.classList.toggle("dark-theme", theme === "dark");
  if (themeToggle) {
    themeToggle.textContent = theme === "dark" ? "Light" : "Dark";
  }
}

const savedTheme = localStorage.getItem("campus-theme") || "light";
applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = body.classList.contains("dark-theme") ? "light" : "dark";
    localStorage.setItem("campus-theme", nextTheme);
    applyTheme(nextTheme);
  });
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((element) => revealObserver.observe(element));

const countdown = document.querySelector("[data-countdown]");

if (countdown) {
  const targetDate = new Date(countdown.dataset.countdown).getTime();
  const dayBox = countdown.querySelector("[data-days]");
  const hourBox = countdown.querySelector("[data-hours]");
  const minuteBox = countdown.querySelector("[data-minutes]");
  const secondBox = countdown.querySelector("[data-seconds]");

  function updateCountdown() {
    const distance = targetDate - Date.now();

    if (distance <= 0) {
      dayBox.textContent = "00";
      hourBox.textContent = "00";
      minuteBox.textContent = "00";
      secondBox.textContent = "00";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    dayBox.textContent = String(days).padStart(2, "0");
    hourBox.textContent = String(hours).padStart(2, "0");
    minuteBox.textContent = String(minutes).padStart(2, "0");
    secondBox.textContent = String(seconds).padStart(2, "0");
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

const registrationForm = document.querySelector("#registrationForm");
const contactForm = document.querySelector("#contactForm");
const successPopup = document.querySelector("#successPopup");

function showError(field, message) {
  const group = field.closest(".form-group");
  const error = group.querySelector(".error-message");
  group.classList.add("invalid");
  error.textContent = message;
}

function clearError(field) {
  const group = field.closest(".form-group");
  const error = group.querySelector(".error-message");
  group.classList.remove("invalid");
  error.textContent = "";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  return /^[6-9]\d{9}$/.test(phone);
}

function validateRequired(field, message) {
  if (!field.value.trim()) {
    showError(field, message);
    return false;
  }

  clearError(field);
  return true;
}

function openPopup() {
  if (successPopup) {
    successPopup.classList.add("open");
  }
}

function closePopup() {
  if (successPopup) {
    successPopup.classList.remove("open");
  }
}

if (registrationForm) {
  const eventSelect = registrationForm.querySelector("#event");
  const selectedEvent = new URLSearchParams(window.location.search).get("event");

  if (selectedEvent && eventSelect) {
    eventSelect.value = selectedEvent;
  }

  registrationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = registrationForm.querySelector("#name");
    const roll = registrationForm.querySelector("#roll");
    const branch = registrationForm.querySelector("#branch");
    const year = registrationForm.querySelector("#year");
    const email = registrationForm.querySelector("#email");
    const phone = registrationForm.querySelector("#phone");
    const eventField = registrationForm.querySelector("#event");

    let isValid = true;
    isValid = validateRequired(name, "Please enter your name.") && isValid;
    isValid = validateRequired(roll, "Please enter your roll number.") && isValid;
    isValid = validateRequired(branch, "Please select your branch.") && isValid;
    isValid = validateRequired(year, "Please select your year.") && isValid;
    isValid = validateRequired(eventField, "Please select an event.") && isValid;

    if (!email.value.trim()) {
      showError(email, "Please enter your email.");
      isValid = false;
    } else if (!isValidEmail(email.value.trim())) {
      showError(email, "Please enter a valid email.");
      isValid = false;
    } else {
      clearError(email);
    }

    if (!phone.value.trim()) {
      showError(phone, "Please enter your phone number.");
      isValid = false;
    } else if (!isValidPhone(phone.value.trim())) {
      showError(phone, "Enter a valid 10 digit Indian mobile number.");
      isValid = false;
    } else {
      clearError(phone);
    }

    if (isValid) {
      registrationForm.reset();
      openPopup();
    }
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = contactForm.querySelector("#contactName");
    const email = contactForm.querySelector("#contactEmail");
    const message = contactForm.querySelector("#message");
    let isValid = true;

    isValid = validateRequired(name, "Please enter your name.") && isValid;
    isValid = validateRequired(message, "Please enter your message.") && isValid;

    if (!email.value.trim()) {
      showError(email, "Please enter your email.");
      isValid = false;
    } else if (!isValidEmail(email.value.trim())) {
      showError(email, "Please enter a valid email.");
      isValid = false;
    } else {
      clearError(email);
    }

    if (isValid) {
      alert("Thank you! Your message has been sent.");
      contactForm.reset();
    }
  });
}

if (successPopup) {
  successPopup.querySelector(".popup-close").addEventListener("click", closePopup);
  successPopup.querySelector(".popup-ok").addEventListener("click", closePopup);
  successPopup.addEventListener("click", (event) => {
    if (event.target === successPopup) {
      closePopup();
    }
  });
}

const lightbox = document.querySelector("#lightbox");

if (lightbox) {
  const lightboxImage = lightbox.querySelector("img");
  const closeButton = lightbox.querySelector(".lightbox-close");

  document.querySelectorAll(".gallery-item img").forEach((image) => {
    image.addEventListener("click", () => {
      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt;
      lightbox.classList.add("open");
    });
  });

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightboxImage.src = "";
  }

  closeButton.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (lightbox && lightbox.classList.contains("open")) {
      lightbox.classList.remove("open");
      lightbox.querySelector("img").src = "";
    }
    closePopup();
  }
});
