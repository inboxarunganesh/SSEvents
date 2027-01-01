/**
 * Core UI interactions for Sri Sumangali Events.
 * Replaces jQuery + Bootstrap JS with lightweight vanilla JavaScript.
 */
(function initSiteInteractions() {
  "use strict";

  /**
   * Accessible mobile navbar toggle (replaces Bootstrap 3 collapse plugin).
   */
  function initNavbarToggle() {
    var toggleBtn = document.querySelector(".navbar-toggle");
    var navMenu = document.getElementById("myNavbar");
    if (!toggleBtn || !navMenu) {
      return;
    }

    function setMenuOpen(isOpen) {
      navMenu.classList.toggle("in", isOpen);
      toggleBtn.classList.toggle("collapsed", !isOpen);
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    }

    setMenuOpen(false);

    toggleBtn.addEventListener("click", function () {
      var isOpen = navMenu.classList.contains("in");
      setMenuOpen(!isOpen);
    });

    navMenu.addEventListener("click", function (event) {
      var target = event.target;
      if (target && target.closest("a") && navMenu.classList.contains("in")) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navMenu.classList.contains("in")) {
        setMenuOpen(false);
        toggleBtn.focus();
      }
    });
  }

  /**
   * Smooth scroll helper honoring prefers-reduced-motion.
   */
  function scrollToElement(element) {
    if (!element) {
      return;
    }
    var prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    element.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start"
    });
  }

  /**
   * Wire scroll-to-top arrow and section CTA buttons.
   */
  function initScrollControls() {
    var upArrow = document.querySelector(".up-arrow");
    if (upArrow) {
      upArrow.addEventListener("click", function (event) {
        event.preventDefault();
        var prefersReducedMotion =
          window.matchMedia &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? "auto" : "smooth"
        });
      });
    }

    var ctaButtons = document.querySelectorAll("[data-scroll-target]");
    for (var i = 0; i < ctaButtons.length; i += 1) {
      ctaButtons[i].addEventListener("click", function () {
        var selector = this.getAttribute("data-scroll-target");
        if (!selector) {
          return;
        }
        scrollToElement(document.querySelector(selector));
      });
    }
  }

  /**
   * Client-side validation and accessible feedback for the contact form.
   */
  function initContactForm() {
    var form = document.querySelector(".contact-form");
    var feedback = document.querySelector(".form-feedback");
    if (!form || !feedback) {
      return;
    }

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var phonePattern = /^[0-9+\-\s()]{7,20}$/;

    function showFeedback(message, isError) {
      feedback.textContent = message;
      feedback.hidden = false;
      feedback.classList.toggle("is-error", isError);
      feedback.classList.toggle("is-success", !isError);
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var nameInput = document.getElementById("name");
      var emailInput = document.getElementById("email");
      var phoneInput = document.getElementById("phone");

      var name = nameInput ? nameInput.value.trim() : "";
      var email = emailInput ? emailInput.value.trim() : "";
      var phone = phoneInput ? phoneInput.value.trim() : "";

      if (name.length < 2) {
        showFeedback("Please enter your name.", true);
        if (nameInput) nameInput.focus();
        return;
      }

      if (!emailPattern.test(email)) {
        showFeedback("Please enter a valid email address.", true);
        if (emailInput) emailInput.focus();
        return;
      }

      if (!phonePattern.test(phone)) {
        showFeedback("Please enter a valid mobile number.", true);
        if (phoneInput) phoneInput.focus();
        return;
      }

      showFeedback(
        "Thank you, " +
          name +
          "! Online submission is not connected yet. Please call 9486256646 or 8072432415 to book your event.",
        false
      );
      form.reset();
    });
  }

  function init() {
    initNavbarToggle();
    initScrollControls();
    initContactForm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
