// Portfolio scripts - each block does one small job.

// Tell the CSS that JavaScript is available (used by the scroll animation)
document.documentElement.classList.add("js");

// 1. Add a background to the navbar after scrolling
const navbar = document.getElementById("mainNav");
function updateNavbar() {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
}
updateNavbar();
window.addEventListener("scroll", updateNavbar, { passive: true });

// 2. Close the mobile menu after clicking a link
const navMenu = document.getElementById("navMenu");
document.querySelectorAll("#navMenu .nav-link").forEach(function (link) {
  link.addEventListener("click", function () {
    if (navMenu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
    }
  });
});

// 3. Fade elements in when they scroll into view
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(function (item) { observer.observe(item); });
} else {
  revealItems.forEach(function (item) { item.classList.add("visible"); });
}

// 4. Contact form: validate, then send with fetch (works with Formspree)
const form = document.getElementById("contactForm");
const statusBox = document.getElementById("formStatus");

function showStatus(type, text) {
  statusBox.innerHTML = '<div class="alert alert-' + type + ' mb-0">' + text + "</div>";
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  statusBox.innerHTML = "";

  if (!form.checkValidity()) {
    form.classList.add("was-validated");
    return;
  }

  // Form not connected yet? Tell the site owner what to do.
  if (form.action.includes("YOUR_FORM_ID")) {
    showStatus("warning", "The form is not connected yet. Add your Formspree form ID in index.html (see README).");
    return;
  }

  const button = form.querySelector("button[type='submit']");
  button.disabled = true;

  fetch(form.action, {
    method: "POST",
    body: new FormData(form),
    headers: { Accept: "application/json" }
  })
    .then(function (response) {
      if (response.ok) {
        showStatus("success", "Thank you! Your message has been sent.");
        form.reset();
        form.classList.remove("was-validated");
      } else {
        showStatus("danger", "Your message could not be sent. Please try again or email me directly.");
      }
    })
    .catch(function () {
      showStatus("danger", "Network error. Please check your connection and try again.");
    })
    .finally(function () {
      button.disabled = false;
    });
});

// 5. Current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();
