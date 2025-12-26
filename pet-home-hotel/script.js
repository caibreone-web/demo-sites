// CozyPaws demo - simple JS only

// Set current year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile nav toggle
const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close menu after clicking a link (mobile)
  nav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// FAQ accordion
document.querySelectorAll("[data-faq] .faq-item").forEach((item) => {
  const btn = item.querySelector(".faq-q");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const open = item.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", String(open));
  });
});

// Booking form - mailto generator (no backend)
const form = document.getElementById("bookingForm");
const msg = document.getElementById("formMsg");

function daysBetween(from, to) {
  const start = new Date(from);
  const end = new Date(to);
  const ms = end - start;
  return Math.ceil(ms / (1000 * 60 * 60 * 24));
}

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    msg.textContent = "";

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const from = String(data.get("from") || "").trim();
    const to = String(data.get("to") || "").trim();
    const petType = String(data.get("petType") || "").trim();
    const petName = String(data.get("petName") || "").trim();
    const notes = String(data.get("notes") || "").trim();

    if (!name || !email || !from || !to || !petType || !petName) {
      msg.textContent = "Please fill in all required fields.";
      return;
    }

    if (new Date(to) <= new Date(from)) {
      msg.textContent = "End date must be after start date.";
      return;
    }

    const nights = daysBetween(from, to);
    const subject = encodeURIComponent(`Booking request • ${petType} • ${petName} (${from} → ${to})`);
    const body = encodeURIComponent(
      `Hello CozyPaws,\n\n` +
      `I'd like to check availability for:\n` +
      `- Name: ${name}\n` +
      `- Email: ${email}\n` +
      `- Pet: ${petType} (${petName})\n` +
      `- Dates: ${from} to ${to} (${nights} nights)\n\n` +
      `Notes:\n${notes || "-"}\n\n` +
      `Thanks!`
    );

    // Demo email address (replace in real project)
    const toEmail = "hello@cozypaws.demo";
    window.location.href = `mailto:${toEmail}?subject=${subject}&body=${body}`;

    msg.textContent = "Opening your email app…";
    form.reset();
  });
}
