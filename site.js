const CTA_LINKS = {
  // Replace these placeholders when official application/contact URLs are available.
  apply: "mailto:contact@example.com?subject=Black%20Relay%202026%20Participant%20Interest",
  advisor: "mailto:contact@example.com?subject=Black%20Relay%202026%20Advisor%20Interest",
  contact: "mailto:contact@example.com?subject=Black%20Relay%202026",
};

for (const anchor of document.querySelectorAll("[data-link]")) {
  const key = anchor.dataset.link;
  if (CTA_LINKS[key]) anchor.href = CTA_LINKS[key];
}

const typewriterTitle = document.querySelector(".typewriter-title");
const eventDates = document.querySelector(".event-dates");

async function typeTitle() {
  if (!typewriterTitle) return;

  const lines = [...typewriterTitle.querySelectorAll("[data-type-text]")];
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion) {
    for (const line of lines) {
      line.textContent = line.dataset.typeText;
      line.classList.add("is-complete");
    }
    eventDates?.classList.add("is-visible");
    return;
  }

  for (const line of lines) line.textContent = "";

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  for (const line of lines) {
    const text = line.dataset.typeText ?? "";
    for (const character of text) {
      line.textContent += character;
      await wait(character === " " ? 45 : 78);
    }
    line.classList.add("is-complete");
    await wait(350);
  }

  eventDates?.classList.add("is-visible");
}

typeTitle();

const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

navToggle?.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    siteNav.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  }
});
