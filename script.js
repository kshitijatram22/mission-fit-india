/* ==========================================================================
   MISSION FIT INDIA — INTERACTIONS & LANGUAGE SWITCHER (Vanilla ES6 JS)
   --------------------------------------------------------------------------
   This file handles:
   1. Language switching (English, Hindi, Marathi) saved in localStorage
   2. Mobile hamburger menu open/close
   3. Sticky navbar scroll effect, active links & 80/20 infographic animation
   4. Service card "Inquire Now" buttons pre-selecting the contact form
   5. Contact form validation and prefilled WhatsApp message generation
   ========================================================================== */

const STORAGE_KEY = "mfi_selected_language";
const PRIMARY_WHATSAPP_NUMBER = "919325260063"; // Himanshu Neware
const SECONDARY_WHATSAPP_NUMBER = "918805125515"; // Dhiraj Neware

let currentLanguage = "en";

/* --------------------------------------------------------------------------
   1. PURE HELPER FUNCTIONS (Validation & WhatsApp Message Builder)
   -------------------------------------------------------------------------- */

/**
 * Validates contact form values and returns an object of field errors.
 * An empty object {} means all inputs are valid.
 */
function validateContactForm(values, dict) {
  const errors = {};
  const name = (values.name || "").trim();
  const phone = (values.phone || "").trim();
  const email = (values.email || "").trim();
  const service = (values.service || "").trim();

  // Check full name
  if (name.length < 2) {
    errors.name = dict.err_name_required;
  }

  // Check phone number (extract digits so spaces or +91 still work)
  const digitsOnly = phone.replace(/\D/g, "");
  if (phone.length === 0) {
    errors.phone = dict.err_phone_required;
  } else if (digitsOnly.length < 10 || digitsOnly.length > 13) {
    errors.phone = dict.err_phone_invalid;
  }

  // Check optional email only if the user typed something
  if (email.length > 0) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      errors.email = dict.err_email_invalid;
    }
  }

  // Check selected service
  if (service.length === 0) {
    errors.service = dict.err_service_required;
  }

  return errors;
}

/**
 * Formats the user's inquiry into a clear WhatsApp consultation message.
 */
function buildWhatsAppMessage(values) {
  const lines = [
    "Hello Mission Fit India / Body Fuel Station,",
    "I would like to request a fitness & nutrition consultation.",
    "",
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
  ];

  if (values.email && values.email.trim()) {
    lines.push(`Email: ${values.email.trim()}`);
  }

  lines.push(`Service Interested In: ${values.service.trim()}`);

  if (values.message && values.message.trim()) {
    lines.push(`Message: ${values.message.trim()}`);
  }

  return lines.join("\n");
}

/**
 * Builds a standard wa.me URL with an encoded prefilled message.
 */
function buildWhatsAppUrl(phoneWithCountryCode, messageText) {
  return `https://wa.me/${phoneWithCountryCode}?text=${encodeURIComponent(messageText)}`;
}

/* --------------------------------------------------------------------------
   2. LANGUAGE SWITCHER (EN | हिन्दी | मराठी)
   -------------------------------------------------------------------------- */

function getSavedLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && TRANSLATIONS[saved]) {
      return saved;
    }
  } catch (error) {
    // Fallback cleanly if localStorage is blocked
  }
  return "en";
}

function populateServiceDropdown(lang, keepSelectedKey) {
  const select = document.getElementById("input-service");
  if (!select) return;

  const dict = TRANSLATIONS[lang];
  const previousValue =
    keepSelectedKey !== undefined ? keepSelectedKey : select.value;

  select.innerHTML = "";

  // Default placeholder option
  const defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.textContent = dict.form_select_default;
  select.appendChild(defaultOption);

  // Add all 12 services in the chosen language
  SERVICE_KEYS.forEach((serviceKey) => {
    const option = document.createElement("option");
    option.value = serviceKey;
    option.textContent = dict[serviceKey];
    select.appendChild(option);
  });

  if (previousValue && SERVICE_KEYS.includes(previousValue)) {
    select.value = previousValue;
  }
}

function applyLanguage(lang) {
  if (!TRANSLATIONS[lang]) {
    lang = "en";
  }

  currentLanguage = lang;
  document.documentElement.lang = lang;

  // Save selection so it stays after refreshing the browser
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch (error) {
    // Ignore storage errors in private browsing modes
  }

  const dict = TRANSLATIONS[lang];

  // Update all text elements marked with data-i18n
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (dict[key]) {
      element.textContent = dict[key];
    }
  });

  // Update all input/textarea placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.getAttribute("data-i18n-placeholder");
    if (dict[key]) {
      element.setAttribute("placeholder", dict[key]);
    }
  });

  // Update service dropdown labels while preserving current selection
  populateServiceDropdown(lang);

  // Highlight active language button in both header and footer
  document.querySelectorAll("[data-lang-btn]").forEach((button) => {
    const isSelected = button.getAttribute("data-lang-btn") === lang;
    button.classList.toggle("is-active", isSelected);
    if (button.hasAttribute("aria-pressed")) {
      button.setAttribute("aria-pressed", String(isSelected));
    }
  });
}

function setupLanguageSwitchers() {
  document.querySelectorAll("[data-lang-btn]").forEach((button) => {
    button.addEventListener("click", () => {
      const selectedLang = button.getAttribute("data-lang-btn");
      applyLanguage(selectedLang);
    });
  });
}

/* --------------------------------------------------------------------------
   3. MOBILE HAMBURGER NAVIGATION
   -------------------------------------------------------------------------- */

function setupMobileNavigation() {
  const menuButton = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  if (!menuButton || !mobileDrawer) return;

  function closeDrawer() {
    mobileDrawer.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  }

  menuButton.addEventListener("click", () => {
    const isNowOpen = mobileDrawer.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isNowOpen));
  });

  // Close drawer after tapping any mobile link
  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  // Close drawer on Escape key for keyboard accessibility
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeDrawer();
    }
  });
}

/* --------------------------------------------------------------------------
   4. STICKY HEADER, ACTIVE NAV HIGHLIGHT & SCROLL ANIMATIONS
   -------------------------------------------------------------------------- */

function setupScrollEffects() {
  const header = document.getElementById("site-header");
  const sectionIds = [
    "home",
    "about",
    "services",
    "nutrition",
    "benefits",
    "contact",
  ];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateHeaderAndActiveNav() {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }

    const scrollPosition = window.scrollY + 140;
    let activeId = "home";

    sections.forEach((section) => {
      if (scrollPosition >= section.offsetTop) {
        activeId = section.id;
      }
    });

    document.querySelectorAll("[data-section]").forEach((link) => {
      const isMatch = link.getAttribute("data-section") === activeId;
      link.classList.toggle("is-active", isMatch);
    });
  }

  window.addEventListener("scroll", updateHeaderAndActiveNav, {
    passive: true,
  });
  updateHeaderAndActiveNav();

  // Reveal sections & trigger 80/20 donut animation when scrolled into view
  const revealElements = document.querySelectorAll(".reveal");
  const donutElement = document.getElementById("fitness-donut");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );

    revealElements.forEach((element) => revealObserver.observe(element));

    if (donutElement) {
      const donutObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              donutElement.classList.add("is-animated");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 },
      );
      donutObserver.observe(donutElement);
    }
  } else {
    // Immediate fallback for older browsers
    revealElements.forEach((element) => element.classList.add("is-visible"));
    if (donutElement) {
      donutElement.classList.add("is-animated");
    }
  }
}

/* --------------------------------------------------------------------------
   5. SERVICE CARD "INQUIRE NOW" SHORTCUTS
   -------------------------------------------------------------------------- */

function setupServiceInquiryButtons() {
  const serviceSelect = document.getElementById("input-service");
  const contactSection = document.getElementById("contact");
  const nameInput = document.getElementById("input-name");

  document.querySelectorAll("[data-select-service]").forEach((button) => {
    button.addEventListener("click", () => {
      const serviceKey = button.getAttribute("data-select-service");

      if (serviceSelect && serviceKey) {
        serviceSelect.value = serviceKey;
        clearFieldError("service");
      }

      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }

      if (nameInput) {
        setTimeout(() => nameInput.focus({ preventScroll: true }), 450);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   6. CONTACT FORM VALIDATION & WHATSAPP SUBMISSION
   -------------------------------------------------------------------------- */

function showFieldError(fieldName, message) {
  const input = document.getElementById(`input-${fieldName}`);
  const errorBox = document.getElementById(`error-${fieldName}`);
  if (input) {
    input.classList.add("is-invalid");
    input.setAttribute("aria-invalid", "true");
  }
  if (errorBox) {
    errorBox.textContent = message;
    errorBox.classList.add("is-visible");
  }
}

function clearFieldError(fieldName) {
  const input = document.getElementById(`input-${fieldName}`);
  const errorBox = document.getElementById(`error-${fieldName}`);
  if (input) {
    input.classList.remove("is-invalid");
    input.removeAttribute("aria-invalid");
  }
  if (errorBox) {
    errorBox.textContent = "";
    errorBox.classList.remove("is-visible");
  }
}

function setupContactForm() {
  const form = document.getElementById("consultation-form");
  const confirmationBox = document.getElementById("form-confirmation");
  const messagePreview = document.getElementById("message-preview");
  const dhirajLink = document.getElementById("whatsapp-dhiraj-link");
  const himanshuLink = document.getElementById("whatsapp-himanshu-link");
  const resetButton = document.getElementById("reset-confirmation-btn");

  if (!form) return;

  // Clear field errors as soon as the user starts fixing them
  ["name", "phone", "email", "service"].forEach((field) => {
    const input = document.getElementById(`input-${field}`);
    if (input) {
      input.addEventListener("input", () => clearFieldError(field));
      input.addEventListener("change", () => clearFieldError(field));
    }
  });

  if (resetButton && confirmationBox) {
    resetButton.addEventListener("click", () => {
      confirmationBox.classList.remove("is-visible");
      const nameInput = document.getElementById("input-name");
      if (nameInput) nameInput.focus();
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const dict = TRANSLATIONS[currentLanguage];
    const nameValue = document.getElementById("input-name").value;
    const phoneValue = document.getElementById("input-phone").value;
    const emailValue = document.getElementById("input-email").value;
    const serviceSelect = document.getElementById("input-service");
    const serviceKey = serviceSelect.value;
    const messageValue = document.getElementById("input-message").value;

    // Clear previous validation errors
    ["name", "phone", "email", "service"].forEach(clearFieldError);

    const errors = validateContactForm(
      {
        name: nameValue,
        phone: phoneValue,
        email: emailValue,
        service: serviceKey,
      },
      dict,
    );

    // If any required field is invalid, show errors and focus the first invalid field
    const errorKeys = Object.keys(errors);
    if (errorKeys.length > 0) {
      errorKeys.forEach((field) => showFieldError(field, errors[field]));
      if (confirmationBox) {
        confirmationBox.classList.remove("is-visible");
      }
      const firstBadInput = document.getElementById(`input-${errorKeys[0]}`);
      if (firstBadInput) firstBadInput.focus();
      return;
    }

    // Use the readable service label in the WhatsApp message
    const selectedServiceLabel =
      TRANSLATIONS[currentLanguage][serviceKey] || serviceKey;

    const whatsappMessage = buildWhatsAppMessage({
      name: nameValue,
      phone: phoneValue,
      email: emailValue,
      service: selectedServiceLabel,
      message: messageValue,
    });

    const dhirajUrl = buildWhatsAppUrl(
      PRIMARY_WHATSAPP_NUMBER,
      whatsappMessage,
    );
    const himanshuUrl = buildWhatsAppUrl(
      SECONDARY_WHATSAPP_NUMBER,
      whatsappMessage,
    );

    if (messagePreview) {
      messagePreview.textContent = whatsappMessage;
    }
    if (dhirajLink) {
      dhirajLink.setAttribute("href", dhirajUrl);
    }
    if (himanshuLink) {
      himanshuLink.setAttribute("href", himanshuUrl);
    }
    if (confirmationBox) {
      confirmationBox.classList.add("is-visible");
      confirmationBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    // When opened directly in a standalone browser tab (not inside an embedded preview frame),
    // automatically open the prepared WhatsApp message link in a new tab.
    if (window.self === window.top && dhirajLink) {
      dhirajLink.click();
    }
  });
}

/* --------------------------------------------------------------------------
   7. INITIALIZE WEBSITE ON PAGE LOAD
   -------------------------------------------------------------------------- */

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const initialLanguage = getSavedLanguage();
    applyLanguage(initialLanguage);
    setupLanguageSwitchers();
    setupMobileNavigation();
    setupScrollEffects();
    setupServiceInquiryButtons();
    setupContactForm();
  });
}

/* Export pure helper functions for Node.js unit testing */
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    validateContactForm,
    buildWhatsAppMessage,
    buildWhatsAppUrl,
  };
}
