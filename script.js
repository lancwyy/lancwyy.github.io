const pages = [...document.querySelectorAll("[data-page]")];
const navLinks = [...document.querySelectorAll("[data-page-link]")];
const nav = document.querySelector(".site-nav");
const navToggle = document.querySelector(".nav-toggle");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const publicationSections = [...document.querySelectorAll("[data-category]")];

function pageFromHash() {
  const hash = window.location.hash.replace("#", "");
  return pages.some((page) => page.dataset.page === hash) ? hash : "research";
}

function setActivePage(pageName) {
  pages.forEach((page) => {
    page.classList.toggle("is-active", page.dataset.page === pageName);
  });

  navLinks.forEach((link) => {
    const isActive = link.dataset.pageLink === pageName;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  nav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

window.addEventListener("hashchange", () => setActivePage(pageFromHash()));
setActivePage(pageFromHash());

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    publicationSections.forEach((section) => {
      section.classList.toggle("is-hidden", filter !== "all" && section.dataset.category !== filter);
    });
  });
});

const canvas = document.querySelector("#networkCanvas");
const ctx = canvas.getContext("2d");
const nodes = [];
const nodeCount = 34;

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = rect.width * ratio;
  canvas.height = rect.height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function seedNodes() {
  nodes.length = 0;
  const { width, height } = canvas.getBoundingClientRect();

  for (let index = 0; index < nodeCount; index += 1) {
    nodes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
      radius: 2 + Math.random() * 3,
      tone: index % 3
    });
  }
}

function drawNetwork() {
  const { width, height } = canvas.getBoundingClientRect();
  ctx.clearRect(0, 0, width, height);

  nodes.forEach((node) => {
    node.x += node.vx;
    node.y += node.vy;

    if (node.x < 0 || node.x > width) node.vx *= -1;
    if (node.y < 0 || node.y > height) node.vy *= -1;
  });

  for (let a = 0; a < nodes.length; a += 1) {
    for (let b = a + 1; b < nodes.length; b += 1) {
      const first = nodes[a];
      const second = nodes[b];
      const distance = Math.hypot(first.x - second.x, first.y - second.y);

      if (distance < 132) {
        ctx.strokeStyle = `rgba(23, 32, 29, ${0.18 - distance / 900})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(first.x, first.y);
        ctx.lineTo(second.x, second.y);
        ctx.stroke();
      }
    }
  }

  nodes.forEach((node) => {
    const colors = ["#1c7c54", "#147c86", "#d96b4d"];
    ctx.fillStyle = colors[node.tone];
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
    ctx.fill();
  });

  requestAnimationFrame(drawNetwork);
}

resizeCanvas();
seedNodes();
drawNetwork();
window.addEventListener("resize", () => {
  resizeCanvas();
  seedNodes();
});
