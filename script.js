const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

function closeMenu() {
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Open navigation");
  siteNav?.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

menuToggle?.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  siteNav?.classList.toggle("is-open", !isExpanded);
  document.body.classList.toggle("menu-open", !isExpanded);
});

siteNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealObserver =
  prefersReducedMotion || !("IntersectionObserver" in window)
    ? null
    : new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 },
      );

function observeReveals(root) {
  root.querySelectorAll(".reveal").forEach((element) => {
    if (revealObserver) {
      revealObserver.observe(element);
    } else {
      element.classList.add("is-visible");
    }
  });
}

async function loadWorkSection() {
  const placeholder = document.querySelector("#work[data-work-source]");
  if (!placeholder) return;

  try {
    const source = placeholder.dataset.workSource;
    const response = await fetch(source);
    if (!response.ok) {
      throw new Error(`Request for ${source} failed with status ${response.status}.`);
    }

    const template = document.createElement("template");
    template.innerHTML = await response.text();
    const workSection = template.content.querySelector("#work");
    if (!workSection) {
      throw new Error(`${source} does not contain a #work section.`);
    }

    placeholder.replaceWith(workSection);
    observeReveals(workSection);
  } catch (error) {
    console.error("Unable to load the portfolio work section.", error);
    placeholder.setAttribute("aria-busy", "false");
    const status = placeholder.querySelector('[role="status"]');
    if (status) {
      status.textContent = "The work section could not be loaded. Please refresh the page.";
    }
  }
}

observeReveals(document);
loadWorkSection();

const yearElement = document.querySelector("#current-year");
if (yearElement) yearElement.textContent = String(new Date().getFullYear());
