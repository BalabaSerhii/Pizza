// Mobile Navigation Toggle
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

navToggle.addEventListener("click", () => {
  const expanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", !expanded);
  navMenu.classList.toggle("active");
});

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    navToggle.setAttribute("aria-expanded", "false");
    navMenu.classList.remove("active");
  });
});

// Header scroll effect
window.addEventListener("scroll", () => {
  const header = document.querySelector(".site-header");
  if (window.scrollY > 100) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Active navigation highlighting
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

function highlightNavigation() {
  let current = "";
  const scrollY = window.pageYOffset + 100;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", highlightNavigation);

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const headerHeight = document.querySelector(".site-header").offsetHeight;
      const targetPosition = targetElement.offsetTop - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

// Fade-in animation on scroll
const fadeElements = document.querySelectorAll(".fade-in");

const fadeInObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.1 }
);

fadeElements.forEach((element) => {
  fadeInObserver.observe(element);
});

// Video placeholder click handler
const videoPlaceholder = document.querySelector(".video-placeholder");
if (videoPlaceholder) {
  videoPlaceholder.addEventListener("click", () => {
    // In a real implementation, this would load/play a video
    alert(
      "Video würde jetzt abgespielt werden. In der finalen Implementierung würde hier ein YouTube/Vimeo Video eingebettet."
    );

    // Example for actual video implementation:
    // videoPlaceholder.innerHTML = '<iframe width="100%" height="100%" src="https://www.youtube.com/embed/VIDEO_ID" frameborder="0" allowfullscreen></iframe>';
  });
}

// Form submission
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Simple form validation
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    if (!name || !email) {
      alert("Bitte füllen Sie alle Pflichtfelder aus (Name und E-Mail).");
      return;
    }

    // Simulate form submission
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;

    submitButton.textContent = "Wird gesendet...";
    submitButton.disabled = true;

    setTimeout(() => {
      alert(
        "Vielen Dank für Ihre Anfrage! Wir werden uns in Kürze bei Ihnen melden."
      );
      contactForm.reset();
      submitButton.textContent = originalText;
      submitButton.disabled = false;
    }, 1500);
  });
}

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  // Set minimum date for event date to today
  const dateInput = document.getElementById("date");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;
  }

  // Initialize active navigation on page load
  highlightNavigation();
});

// Google Maps integration placeholder
function initMap() {
  // This would be replaced with actual Google Maps API code
  console.log("Google Maps würde hier initialisiert werden");

  // Example implementation:
  /*
    const map = new google.maps.Map(document.querySelector('.map-placeholder'), {
        center: { lat: 49.9935, lng: 8.3040 }, // Bischofsheim coordinates
        zoom: 15,
        styles: [...] // Custom map styles
    });
    
    new google.maps.Marker({
        position: { lat: 49.9935, lng: 8.3040 },
        map: map,
        title: 'Pizzawagen Rhein-Main'
    });
    */
}

// Load Google Maps API (commented out for now)
// const script = document.createElement('script');
// script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&callback=initMap`;
// script.async = true;
// document.head.appendChild(script);
