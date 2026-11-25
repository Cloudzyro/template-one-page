// Small enhancements: mobile menu, current section in the menu, and the quote form.
// The page works without any of this.

const menuButton = document.querySelector(".menu-button");
const nav = document.getElementById("site-nav");

menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "Close" : "Menu";
});
nav?.addEventListener("click", (event) => {
  if (event.target.closest("a") && nav.classList.contains("open")) {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "Menu";
  }
});

// Mark the menu link for the section on screen.
const links = new Map(
  [...document.querySelectorAll('.site-nav a[href^="#"]')].map((a) => [a.getAttribute("href").slice(1), a]),
);
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        links.forEach((a) => a.removeAttribute("aria-current"));
        links.get(entry.target.id)?.setAttribute("aria-current", "true");
      }
    },
    { rootMargin: "-40% 0px -55% 0px" },
  );
  links.forEach((_, id) => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  });
}

document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

// Quote form: posts to data-endpoint when set, otherwise opens an email.
const form = document.querySelector(".quote-form");
const status = form?.querySelector(".form-status");

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  let firstInvalid = null;
  form.querySelectorAll("[required]").forEach((field) => {
    const ok = field.value.trim() !== "" && (field.type !== "email" || /.+@.+\..+/.test(field.value));
    field.setAttribute("aria-invalid", ok ? "false" : "true");
    if (!ok && !firstInvalid) firstInvalid = field;
  });
  if (firstInvalid) {
    status.textContent = "Please fill in your name, a valid email and a few words about the piece.";
    firstInvalid.focus();
    return;
  }

  const data = new FormData(form);
  const endpoint = form.dataset.endpoint?.trim();

  if (!endpoint) {
    const lines = [...data.entries()].map(([key, value]) => `${key}: ${value}`).join("\n");
    const subject = encodeURIComponent(`Quote request: ${data.get("piece")}`);
    window.location.href = `mailto:${form.dataset.email}?subject=${subject}&body=${encodeURIComponent(lines)}`;
    status.textContent = "Online sending isn't set up yet, so your email app should open with your message filled in.";
    return;
  }

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  status.textContent = "Sending";
  try {
    const response = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error(String(response.status));
    form.reset();
    status.textContent = "Thanks, we've got it. Expect a reply within two working days.";
  } catch {
    status.innerHTML = `That didn't go through. Please email <a href="mailto:${form.dataset.email}">${form.dataset.email}</a> instead.`;
  } finally {
    button.disabled = false;
  }
});
