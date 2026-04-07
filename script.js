/* =============================================
   KRISHNA DENTAL HOSPITAL — JAVASCRIPT
   =============================================
   CONFIGURATION — Edit these values for your clinic:
   ============================================= */

// ✏️ EDIT: Your clinic's WhatsApp number (country code + number, no spaces or +)
const WHATSAPP_NUMBER = "919828257321";

// ✏️ EDIT: Your clinic name (used in WhatsApp message)
const CLINIC_NAME = "KRISHNA DENTAL HOSPITAL";

/* =============================================
   NAVBAR — Scroll shadow + Hamburger menu
   ============================================= */
const navbar    = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks  = document.getElementById("navLinks");

// Add shadow on scroll
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
});

// Toggle mobile menu
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  navLinks.classList.toggle("open");
  document.body.style.overflow = navLinks.classList.contains("open") ? "hidden" : "";
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
    document.body.style.overflow = "";
  });
});

/* =============================================
   SMOOTH SCROLL — For all anchor links
   ============================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 72;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - offset,
        behavior: "smooth"
      });
    }
  });
});

/* =============================================
   TESTIMONIALS SLIDER
   ============================================= */
(function initSlider() {
  const track  = document.getElementById("testimonialsTrack");
  const dots   = document.getElementById("sliderDots");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  if (!track) return;

  const cards = track.querySelectorAll(".testimonial-card");
  let current  = 0;
  let autoPlay;

  // Determine visible cards per breakpoint
  function getVisible() {
    if (window.innerWidth <= 480)  return 1;
    if (window.innerWidth <= 900)  return 2;
    return 3;
  }

  function getMaxIndex() {
    return Math.max(0, cards.length - getVisible());
  }

  // Build dots
  function buildDots() {
    dots.innerHTML = "";
    const total = getMaxIndex() + 1;
    for (let i = 0; i < total; i++) {
      const dot = document.createElement("button");
      dot.className = "slider-dot" + (i === current ? " active" : "");
      dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
      dot.addEventListener("click", () => goTo(i));
      dots.appendChild(dot);
    }
  }

  function updateDots() {
    dots.querySelectorAll(".slider-dot").forEach((d, i) => {
      d.classList.toggle("active", i === current);
    });
  }

  function getSlideWidth() {
    const visible = getVisible();
    const gap     = 20; // matches CSS gap in px
    const containerW = track.parentElement.offsetWidth;
    return (containerW - gap * (visible - 1)) / visible + gap;
  }

  function goTo(index) {
    const max = getMaxIndex();
    current = Math.max(0, Math.min(index, max));
    track.style.transform = `translateX(-${current * getSlideWidth()}px)`;
    updateDots();
  }

  prevBtn.addEventListener("click", () => { goTo(current - 1); resetAutoPlay(); });
  nextBtn.addEventListener("click", () => { goTo(current + 1); resetAutoPlay(); });

  function startAutoPlay() {
    autoPlay = setInterval(() => {
      goTo(current >= getMaxIndex() ? 0 : current + 1);
    }, 5000);
  }

  function resetAutoPlay() {
    clearInterval(autoPlay);
    startAutoPlay();
  }

  // Touch swipe support
  let startX = 0;
  track.addEventListener("touchstart", e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener("touchend",   e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) diff > 0 ? goTo(current + 1) : goTo(current - 1);
    resetAutoPlay();
  });

  function init() {
    buildDots();
    goTo(0);
    startAutoPlay();
  }

  init();
  window.addEventListener("resize", init);
})();

/* =============================================
   FAQ ACCORDION
   ============================================= */
document.querySelectorAll(".faq-question").forEach(btn => {
  btn.addEventListener("click", function () {
    const answer   = this.nextElementSibling;
    const isOpen   = this.getAttribute("aria-expanded") === "true";

    // Close all open items
    document.querySelectorAll(".faq-question").forEach(q => {
      q.setAttribute("aria-expanded", "false");
      q.nextElementSibling.classList.remove("open");
    });

    // Toggle clicked item
    if (!isOpen) {
      this.setAttribute("aria-expanded", "true");
      answer.classList.add("open");
    }
  });
});

/* =============================================
   APPOINTMENT FORM — Validation + WhatsApp redirect
   ============================================= */
(function initForm() {
  const form       = document.getElementById("appointmentForm");
  const submitBtn  = document.getElementById("submitBtn");
  const successBox = document.getElementById("formSuccess");

  if (!form) return;

  // Set today as minimum date
  const dateInput = document.getElementById("prefDate");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.setAttribute("min", today);
  }

  // Field validation rules
  const rules = {
    fullName: {
      el:      () => document.getElementById("fullName"),
      errEl:   () => document.getElementById("fullNameError"),
      validate: v => v.trim().length >= 2 ? "" : "Please enter your full name (at least 2 characters)."
    },
    phone: {
      el:      () => document.getElementById("phone"),
      errEl:   () => document.getElementById("phoneError"),
      validate: v => /^[\d\s\+\-\(\)]{7,15}$/.test(v.trim()) ? "" : "Please enter a valid phone number."
    },
    email: {
      el:      () => document.getElementById("email"),
      errEl:   () => document.getElementById("emailError"),
      validate: v => v.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Please enter a valid email address."
    },
    prefDate: {
      el:      () => document.getElementById("prefDate"),
      errEl:   () => document.getElementById("prefDateError"),
      validate: v => v ? "" : "Please select your preferred date."
    },
    prefTime: {
      el:      () => document.getElementById("prefTime"),
      errEl:   () => document.getElementById("prefTimeError"),
      validate: v => v ? "" : "Please select a time slot."
    },
    treatment: {
      el:      () => document.getElementById("treatment"),
      errEl:   () => document.getElementById("treatmentError"),
      validate: v => v ? "" : "Please select a treatment type."
    }
  };

  // Live validation on blur
  Object.values(rules).forEach(rule => {
    const el = rule.el();
    if (!el) return;
    el.addEventListener("blur", () => validateField(rule));
    el.addEventListener("input", () => { if (el.classList.contains("error")) validateField(rule); });
  });

  function validateField(rule) {
    const el  = rule.el();
    const err = rule.errEl();
    if (!el || !err) return true;
    const message = rule.validate(el.value);
    el.classList.toggle("error", !!message);
    err.textContent = message;
    return !message;
  }

  function validateAll() {
    return Object.values(rules).map(validateField).every(Boolean);
  }

  // Build WhatsApp message from form data
  function buildWhatsAppMessage() {
    const name      = document.getElementById("fullName").value.trim();
    const phone     = document.getElementById("phone").value.trim();
    const email     = document.getElementById("email").value.trim();
    const date      = document.getElementById("prefDate").value;
    const time      = document.getElementById("prefTime").value;
    const treatment = document.getElementById("treatment").value;
    const message   = document.getElementById("message").value.trim();

    // Format date nicely
    const formattedDate = date
      ? new Date(date + "T00:00:00").toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })
      : "Not specified";

    const msg = [
      `🦷 *Appointment Request — ${CLINIC_NAME}*`,
      ``,
      `👤 *Name:* ${name}`,
      `📞 *Phone:* ${phone}`,
      email ? `✉️ *Email:* ${email}` : null,
      `📅 *Date:* ${formattedDate}`,
      `⏰ *Time:* ${time}`,
      `🔬 *Treatment:* ${treatment}`,
      message ? `💬 *Notes:* ${message}` : null,
      ``,
      `_Sent via ${CLINIC_NAME} website_`
    ].filter(line => line !== null).join("\n");

    return encodeURIComponent(msg);
  }

  // Form submit handler
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!validateAll()) {
      // Scroll to first error
      const firstError = form.querySelector(".error");
      if (firstError) firstError.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    // Disable button briefly
    submitBtn.disabled = true;
    submitBtn.textContent = "Opening WhatsApp…";

    // Show success message
    successBox.classList.add("show");
    successBox.scrollIntoView({ behavior: "smooth", block: "nearest" });

    // Build and open WhatsApp link
    const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${buildWhatsAppMessage()}`;

    setTimeout(() => {
      window.open(waLink, "_blank");
      submitBtn.disabled = false;
      submitBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
        Confirm Appointment via WhatsApp`;
      form.reset();
      setTimeout(() => successBox.classList.remove("show"), 6000);
    }, 800);
  });
})();

/* =============================================
   SCROLL ANIMATIONS — Fade-in on scroll
   ============================================= */
(function initScrollAnimations() {
  // Add base styles for animation
  const style = document.createElement("style");
  style.textContent = `
    .fade-in-up {
      opacity: 0;
      transform: translateY(28px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    .fade-in-up.visible {
      opacity: 1;
      transform: translateY(0);
    }
  `;
  document.head.appendChild(style);

  // Elements to animate
  const targets = document.querySelectorAll(
    ".service-card, .why-card, .doctor-card, .gallery-item, .testimonial-card, " +
    ".contact-info-card, .faq-item, .about-content, .about-visual, " +
    ".hero-badge, .trust-item"
  );

  targets.forEach((el, i) => {
    el.classList.add("fade-in-up");
    el.style.transitionDelay = `${(i % 4) * 0.08}s`;
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  targets.forEach(el => observer.observe(el));
})();

/* =============================================
   ACTIVE NAV LINK — Highlight on scroll
   ============================================= */
(function initActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-links a[href^='#']");

  function onScroll() {
    const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) + 20 || 92;
    let active = "";

    sections.forEach(section => {
      if (section.getBoundingClientRect().top <= offset) {
        active = "#" + section.id;
      }
    });

    navItems.forEach(link => {
      link.style.fontWeight = link.getAttribute("href") === active ? "700" : "";
      link.style.color      = link.getAttribute("href") === active ? "var(--primary)" : "";
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
})();
