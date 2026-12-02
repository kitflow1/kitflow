document.querySelectorAll(".post-sale, .plans-and-gifts, .growth-suite, .testimonial, .review-strip, .account-tools, .comparison, .studio-suite, .shop-tools, .bundle-banner, .guarantees").forEach((section) => section.remove());

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("locked", isOpen);
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("locked");
  });
});

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".product-card").forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

const serviceDetailsModal = document.querySelector(".service-details-modal");
const serviceDetailsTitle = serviceDetailsModal?.querySelector(".product-modal-title");
const serviceDetailsDescription = serviceDetailsModal?.querySelector(".product-modal-description");
const serviceOrderForm = serviceDetailsModal?.querySelector(".service-order-form");

function openServiceDetails(card) {
  const title = card.querySelector("h3")?.textContent.trim();
  const description = card.querySelector("p")?.textContent.trim();
  if (!title || !description || !serviceDetailsModal) return;

  const subject = `Porosi shërbimi: ${title}`;
  serviceDetailsTitle.textContent = title;
  serviceDetailsDescription.textContent = description;
  serviceOrderForm.elements.service.value = title;
  serviceOrderForm.elements.description.value = description;
  serviceOrderForm.elements._subject.value = subject;
  serviceOrderForm.reset();
  serviceOrderForm.elements.service.value = title;
  serviceOrderForm.elements.description.value = description;
  serviceOrderForm.elements._subject.value = subject;
  serviceOrderForm.querySelector(".service-order-status").textContent = "";
  serviceDetailsModal.classList.add("open");
  serviceDetailsModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("locked");
}

document.querySelectorAll(".service-card").forEach((card) => {
  card.querySelector(".service-details-trigger")?.addEventListener("click", () => openServiceDetails(card));
});

document.querySelectorAll(".solution-card").forEach((card) => {
  const detailsButton = document.createElement("button");
  detailsButton.className = "solution-details-trigger";
  detailsButton.type = "button";
  detailsButton.innerHTML = "Shiko detajet <span>↗</span>";
  detailsButton.addEventListener("click", () => openServiceDetails(card));
  card.append(detailsButton);
});

serviceOrderForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(serviceOrderForm);
  const serviceName = formData.get("service");
  const description = formData.get("description");
  const name = formData.get("name");
  const email = formData.get("email");
  const phone = formData.get("phone") || "Nuk është dhënë";
  const message = formData.get("message");
  const subject = `Porosi shërbimi: ${serviceName}`;
  const body = `Përshëndetje KitFlow,\n\nDua të porosis këtë shërbim:\n${serviceName}\n\nPërshkrimi:\n${description}\n\nEmri: ${name}\nEmail: ${email}\nTelefoni: ${phone}\nDetaje: ${message}\n`;
  serviceOrderForm.querySelector(".service-order-status").textContent = "Email-i po hapet...";
  window.location.href = `mailto:kitflow1@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

function closeServiceDetails() {
  serviceDetailsModal?.classList.remove("open");
  serviceDetailsModal?.setAttribute("aria-hidden", "true");
  document.body.classList.remove("locked");
}

serviceDetailsModal?.querySelector(".service-details-close")?.addEventListener("click", closeServiceDetails);
serviceDetailsModal?.addEventListener("click", (event) => {
  if (event.target === serviceDetailsModal) closeServiceDetails();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && serviceDetailsModal?.classList.contains("open")) closeServiceDetails();
});

const searchOverlay = document.querySelector(".search-overlay");
const searchInput = searchOverlay?.querySelector("input");

function closeSearch() {
  searchOverlay?.classList.remove("open");
  searchOverlay?.setAttribute("aria-hidden", "true");
  document.body.classList.remove("locked");
}

document.querySelector(".search-trigger")?.addEventListener("click", () => {
  searchOverlay?.classList.add("open");
  searchOverlay?.setAttribute("aria-hidden", "false");
  document.body.classList.add("locked");
  searchInput?.focus();
});
document.querySelector(".search-close")?.addEventListener("click", closeSearch);
searchOverlay?.addEventListener("click", (event) => {
  if (event.target === searchOverlay) closeSearch();
});
searchInput?.addEventListener("input", () => {
  const term = searchInput.value.toLowerCase().trim();
  document.querySelectorAll(".product-card").forEach((card) => {
    card.classList.toggle("hidden", term !== "" && !card.textContent.toLowerCase().includes(term));
  });
});
searchInput?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    closeSearch();
    document.querySelector("#collections")?.scrollIntoView({ behavior: "smooth" });
  }
});

document.querySelectorAll(".search-suggestions button").forEach((button) => {
  button.addEventListener("click", () => {
    if (searchInput) searchInput.value = button.textContent;
  });
});

const cookieConsent = document.querySelector(".cookie-consent");
if (cookieConsent && !localStorage.getItem("digistore-cookie-choice")) {
  cookieConsent.classList.add("open");
  cookieConsent.setAttribute("aria-hidden", "false");
}
document.querySelector(".cookie-accept")?.addEventListener("click", () => {
  localStorage.setItem("digistore-cookie-choice", "accepted");
  cookieConsent?.classList.remove("open");
  cookieConsent?.setAttribute("aria-hidden", "true");
});
document.querySelector(".cookie-reject")?.addEventListener("click", () => {
  localStorage.setItem("digistore-cookie-choice", "essential");
  cookieConsent?.classList.remove("open");
  cookieConsent?.setAttribute("aria-hidden", "true");
});

const toast = document.querySelector(".toast");
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

document.querySelector(".request-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  showToast("Kërkesa u përgatit. Konfirmimi online do të aktivizohet më vonë.");
  event.currentTarget.reset();
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
