const slides = Array.from(document.querySelectorAll(".hero-slide"));
const currentSlide = document.querySelector("#slide-current");
const previousButton = document.querySelector("#slide-prev");
const nextButton = document.querySelector("#slide-next");
const hero = document.querySelector(".hero");
let activeSlide = 0;
let slideTimer;
let serviceSlideTimer;
const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const slideshowDelay = 2000;

function showSlide(index) {
  activeSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, slideIndex) => slide.classList.toggle("is-active", slideIndex === activeSlide));
  currentSlide.textContent = String(activeSlide + 1).padStart(2, "0");
}

function restartSlideshow() {
  window.clearInterval(slideTimer);
  if (reduceMotion) return;
  slideTimer = window.setInterval(() => showSlide(activeSlide + 1), slideshowDelay);
}

previousButton.addEventListener("click", () => { showSlide(activeSlide - 1); restartSlideshow(); });
nextButton.addEventListener("click", () => { showSlide(activeSlide + 1); restartSlideshow(); });
hero.addEventListener("mouseenter", () => window.clearInterval(slideTimer));
hero.addEventListener("mouseleave", restartSlideshow);
restartSlideshow();

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  menuButton.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
  navigation.classList.remove("is-open");
}));

document.querySelector("#inquiry-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const fields = new FormData(form);
  const subject = `PrimeCraft service inquiry: ${fields.get("service")}`;
  const body = [
    `Name: ${fields.get("name")}`,
    `Phone: ${fields.get("phone")}`,
    `Email: ${fields.get("email")}`,
    `Service: ${fields.get("service")}`,
    "",
    "Project details:",
    fields.get("message"),
  ].join("\n");
  document.querySelector("#form-note").textContent = "Opening your email app with the inquiry details...";
  window.location.href = `mailto:mqr.rajput@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

document.querySelector("#year").textContent = new Date().getFullYear();

const photoLibrary = {
  glass: { src: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85", alt: "Bright contemporary room with large glazed windows" },
  aluminium: { src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85", alt: "Modern residence with refined window and exterior details" },
  carpentry: { src: "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=85", alt: "Custom wood cabinetry and joinery in a warm interior" },
  interior: { src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85", alt: "Layered, contemporary living room interior design" },
  exterior: { src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85", alt: "Modern villa exterior with clean architectural lines" },
  tile: { src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85", alt: "Detailed tile and finish work in a contemporary home" },
  plumbing: { src: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=85", alt: "Modern bathroom sanitary fixtures and fittings" },
  electrical: { src: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1200&q=85", alt: "Technician completing an electrical installation" },
  maintenance: { src: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=85", alt: "Property maintenance professional carrying out a repair" },
  renovation: { src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=85", alt: "Construction drawings and renovation project planning" },
};

const serviceDetails = {
  glass: {
    category: "GLASS & GLAZING",
    title: "Glass Works",
    summary: "Bring more light and openness into your property with glass fitted to suit the space.",
    description: "We help plan and install glass elements for homes and business interiors, from initial measurements and finish selection through careful fitting and a clean handover.",
    points: ["Partitions, shower screens, doors and interior glazing", "Balustrades, mirrors and replacement glass", "Site measurement, hardware selection and installation"],
    photos: ["glass", "interior", "aluminium", "exterior", "tile"],
  },
  aluminium: {
    category: "ALUMINIUM FABRICATION",
    title: "Aluminium Works",
    summary: "Precise aluminium details for openings, room divisions and exterior upgrades.",
    description: "From replacement frames to custom doors and window systems, we coordinate dimensions, profiles and hardware to complement your property and its everyday use.",
    points: ["Aluminium doors, windows, frames and partitions", "Screening, edging and selected custom metalwork", "Measurement, fitting and finishing coordination"],
    photos: ["aluminium", "exterior", "glass", "renovation", "interior"],
  },
  carpentry: {
    category: "CARPENTRY & JOINERY",
    title: "Carpentry & Wood Works",
    summary: "Useful, well-finished woodwork made around your room, storage needs and style.",
    description: "We take on practical carpentry and joinery work for residential and commercial spaces, helping make better use of awkward corners and giving tired fittings a considered update.",
    points: ["Wardrobes, shelving, cabinets and storage solutions", "Internal doors, counters, trims and repairs", "Finish and hardware choices coordinated to the project"],
    photos: ["carpentry", "interior", "renovation", "glass", "tile"],
  },
  interior: {
    category: "INTERIOR DESIGN & FIT-OUT",
    title: "Interior Design",
    summary: "A more cohesive interior, planned around how you use the space every day.",
    description: "We bring together layout ideas, surface finishes, lighting and fit-out details to help turn a brief into a practical, comfortable interior. The scope can focus on one room or extend across a wider refresh.",
    points: ["Space planning, finish palettes and design coordination", "Interior fit-outs, partitions, joinery and feature details", "Room refreshes for villas, apartments and workspaces"],
    photos: ["interior", "carpentry", "glass", "tile", "aluminium"],
  },
  exterior: {
    category: "EXTERIOR DESIGN",
    title: "Exterior Design",
    summary: "Refresh the outside of your property with practical, coordinated improvements.",
    description: "We help improve the appearance and function of exterior areas through finish updates and selected renovation work, with materials and details chosen to suit the property.",
    points: ["Facade finish updates and exterior painting coordination", "Entry, boundary and selected outdoor improvements", "Material selection and project scope planning"],
    photos: ["exterior", "aluminium", "renovation", "glass", "interior"],
  },
  tile: {
    category: "TILING & FINISHES",
    title: "Tile Works",
    summary: "Clean lines and durable surfaces start with careful preparation and setting out.",
    description: "Our tiling scope covers new installations and replacements in kitchens, bathrooms and living areas. We plan patterns and transitions before work begins, then focus on even spacing and tidy finishing.",
    points: ["Floor and wall tiling for selected rooms and areas", "Tile replacement, grout renewal and edge finishing", "Surface preparation and layout coordination"],
    photos: ["tile", "plumbing", "interior", "glass", "renovation"],
  },
  plumbing: {
    category: "PLUMBING & SANITARY",
    title: "Plumbing & Sanitary",
    summary: "Thoughtful fixture upgrades and responsive help with common plumbing needs.",
    description: "We support property owners with sanitary fixture replacements, plumbing repairs and bathroom or kitchen updates. We assess the requested work and confirm the appropriate scope before proceeding.",
    points: ["Tap, basin, toilet and shower fixture installation", "Leak checks, fittings and common plumbing repairs", "Bathroom and kitchen sanitary upgrades"],
    photos: ["plumbing", "tile", "interior", "glass", "maintenance"],
  },
  electrical: {
    category: "ELECTRICAL SERVICES",
    title: "Electrical Services",
    summary: "Practical electrical improvements that make rooms easier to use.",
    description: "For residential and commercial spaces, we coordinate requested lighting, switch and fitting work with attention to the property's requirements and a clear explanation of the agreed scope.",
    points: ["Light fixtures, switches, sockets and selected upgrades", "Electrical maintenance and fault reporting", "Work scoped with safety and property requirements in mind"],
    photos: ["electrical", "maintenance", "interior", "renovation", "aluminium"],
  },
  maintenance: {
    category: "PROPERTY CARE",
    title: "Maintenance Services",
    summary: "Reliable help with the small repairs and regular upkeep that keep a property working.",
    description: "From a short handyman visit to a list of maintenance tasks, we help homeowners and property managers organise routine repairs and keep track of the next items that need attention.",
    points: ["Handyman repairs and fixture adjustments", "Villa and apartment upkeep visits", "Punch lists, minor repairs and maintenance coordination"],
    photos: ["maintenance", "plumbing", "electrical", "exterior", "tile"],
  },
  renovation: {
    category: "RENOVATION & CONSTRUCTION",
    title: "Renovation & Construction",
    summary: "A clear, manageable plan for small construction and renovation projects.",
    description: "We help define the work, coordinate relevant trades and carry out considered improvements to residential and commercial properties. Project scope and timing are discussed before work begins.",
    points: ["Small construction and room renovation projects", "Multi-trade coordination for selected upgrades", "Work planning, progress updates and finishing details"],
    photos: ["renovation", "exterior", "interior", "carpentry", "aluminium"],
  },
};

const serviceDialog = document.querySelector("#service-dialog");
const serviceGalleryImage = document.querySelector("#service-gallery-image");
const galleryCount = document.querySelector("#gallery-count");
let activeServicePhotos = [];
let activePhotoIndex = 0;

function openServiceDialog() {
  if (typeof serviceDialog.showModal === "function") {
    serviceDialog.showModal();
    return;
  }
  serviceDialog.classList.add("is-open");
  serviceDialog.setAttribute("aria-modal", "true");
  document.body.classList.add("service-dialog-fallback-open");
  document.querySelector(".dialog-close").focus();
}

function stopServiceSlideshow() {
  window.clearInterval(serviceSlideTimer);
}

function startServiceSlideshow() {
  stopServiceSlideshow();
  if (reduceMotion || activeServicePhotos.length < 2) return;
  serviceSlideTimer = window.setInterval(() => showServicePhoto(activePhotoIndex + 1), slideshowDelay);
}

function closeServiceDialog() {
  stopServiceSlideshow();
  if (typeof serviceDialog.close === "function" && serviceDialog.open) {
    serviceDialog.close();
    return;
  }
  serviceDialog.classList.remove("is-open");
  serviceDialog.removeAttribute("aria-modal");
  document.body.classList.remove("service-dialog-fallback-open");
}

function showServicePhoto(index) {
  activePhotoIndex = (index + activeServicePhotos.length) % activeServicePhotos.length;
  const photo = activeServicePhotos[activePhotoIndex];
  serviceGalleryImage.classList.add("is-changing");
  serviceGalleryImage.alt = photo.alt;
  serviceGalleryImage.addEventListener("load", () => serviceGalleryImage.classList.remove("is-changing"), { once: true });
  serviceGalleryImage.addEventListener("error", () => serviceGalleryImage.classList.remove("is-changing"), { once: true });
  serviceGalleryImage.src = photo.src;
  if (serviceGalleryImage.complete && serviceGalleryImage.naturalWidth > 0) {
    serviceGalleryImage.classList.remove("is-changing");
  }
  galleryCount.textContent = `${String(activePhotoIndex + 1).padStart(2, "0")} / ${String(activeServicePhotos.length).padStart(2, "0")}`;
  const nextPhoto = new Image();
  nextPhoto.src = activeServicePhotos[(activePhotoIndex + 1) % activeServicePhotos.length].src;
}

document.querySelectorAll(".service-card[data-service]").forEach((card) => {
  card.addEventListener("click", () => {
    const service = serviceDetails[card.dataset.service];
    if (!service) return;
    document.querySelector("#service-category").textContent = service.category;
    document.querySelector("#service-dialog-title").textContent = service.title;
    document.querySelector("#service-summary").textContent = service.summary;
    document.querySelector("#service-description").textContent = service.description;
    const servicePoints = document.querySelector("#service-points");
    while (servicePoints.firstChild) servicePoints.removeChild(servicePoints.firstChild);
    service.points.forEach((point) => {
      const item = document.createElement("li");
      item.textContent = point;
      servicePoints.appendChild(item);
    });
    activeServicePhotos = service.photos.map((photoName) => photoLibrary[photoName]);
    activePhotoIndex = 0;
    showServicePhoto(activePhotoIndex);
    openServiceDialog();
    startServiceSlideshow();
  });
});

document.querySelector("#gallery-previous").addEventListener("click", () => {
  showServicePhoto(activePhotoIndex - 1);
  startServiceSlideshow();
});
document.querySelector("#gallery-next").addEventListener("click", () => {
  showServicePhoto(activePhotoIndex + 1);
  startServiceSlideshow();
});
document.querySelector(".dialog-close").addEventListener("click", closeServiceDialog);
document.querySelector("#service-quote-link").addEventListener("click", closeServiceDialog);
serviceDialog.addEventListener("close", stopServiceSlideshow);
serviceDialog.addEventListener("click", (event) => {
  if (event.target === serviceDialog) closeServiceDialog();
});
document.body.addEventListener("click", (event) => {
  if (document.body.classList.contains("service-dialog-fallback-open") && event.target === document.body) {
    closeServiceDialog();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && serviceDialog.classList.contains("is-open")) closeServiceDialog();
});

const reviewViewport = document.querySelector("#review-viewport");
const reviewTrack = document.querySelector(".review-track");
const reviewCount = document.querySelector("#review-count");

function updateReviewCount() {
  reviewCount.textContent = String(reviewTrack.querySelectorAll(".review-card").length);
}

function createReviewCard(review) {
  const card = document.createElement("article");
  card.className = "review-card customer-review-card";

  const quote = document.createElement("p");
  quote.textContent = `“${review.text}”`;

  const attribution = document.createElement("div");
  const name = document.createElement("strong");
  name.textContent = review.name;
  const detail = document.createElement("small");
  detail.textContent = `${review.location}, UAE · ${review.service} · ${review.rating}/5`;
  attribution.append(name, detail);
  card.append(quote, attribution);
  return card;
}

updateReviewCount();
new MutationObserver(updateReviewCount).observe(reviewTrack, { childList: true });

async function loadReviews() {
  const emptyState = document.querySelector("#review-empty");
  try {
    const response = await fetch("/api/reviews", { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("Review service unavailable");
    const reviews = await response.json();
    reviews.forEach((review) => reviewTrack.appendChild(createReviewCard(review)));
    emptyState.hidden = reviews.length > 0;
    emptyState.textContent = "Be the first to share your experience with PrimeCraft.";
  } catch {
    emptyState.hidden = false;
    emptyState.textContent = "Reviews are temporarily unavailable. Please try again shortly.";
  }
}

loadReviews();

function scrollReviews(direction) {
  const distance = reviewViewport.clientWidth * 0.9 * direction;
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || typeof reviewViewport.scrollBy !== "function") reviewViewport.scrollLeft += distance;
  else reviewViewport.scrollBy({ left: distance, behavior: "smooth" });
}

document.querySelector("#reviews-previous").addEventListener("click", () => scrollReviews(-1));
document.querySelector("#reviews-next").addEventListener("click", () => scrollReviews(1));

document.querySelector("#review-form").addEventListener("submit", (event) => {
  event.preventDefault();
  submitReview(event.currentTarget);
});

async function submitReview(form) {
  const submitButton = form.querySelector("button[type='submit']");
  const fields = new FormData(form);
  const review = {
    name: String(fields.get("name")).trim(),
    location: String(fields.get("location")),
    service: String(fields.get("service")),
    rating: Number(fields.get("rating")),
    text: String(fields.get("review")).trim(),
    consent: fields.get("consent") === "on",
  };
  const note = document.querySelector("#review-form-note");
  submitButton.disabled = true;
  note.textContent = "Publishing your review...";
  try {
    const response = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(review),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Your review could not be published.");
    document.querySelector("#review-empty").hidden = true;
    reviewTrack.insertBefore(createReviewCard(result), reviewTrack.firstChild);
    updateReviewCount();
    form.reset();
    note.textContent = "Thanks for sharing. Your review is now published on the website.";
  } catch (error) {
    note.textContent = error.message || "We couldn't publish your review just now. Please try again.";
  } finally {
    submitButton.disabled = false;
  }
}

const revealElements = document.querySelectorAll(".intro-grid, .proof-strip, .services-heading, .service-card, .reviews-heading, .review-card, .review-invite, .amc-image, .amc-copy, .quote-intro, .quote-form");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}