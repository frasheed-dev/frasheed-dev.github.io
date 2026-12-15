// Theme toggle
document.getElementById("theme-toggle").addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});
document.getElementById("year").textContent = new Date().getFullYear();

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function projectCard(p) {
  const metrics = p.metrics.map((m) => `<div class="metric"><strong>${esc(m.value)}</strong><span>${esc(m.label)}</span></div>`).join("");
  const bars = p.bars
    ? `<div class="bars">${esc(p.bars.label)}
        <div class="bar"><i data-w="${p.bars.from}"></i></div><span>${esc(p.bars.fromLabel)}</span>
        <div class="bar to"><i data-w="${p.bars.to}"></i></div><span>${esc(p.bars.toLabel)}</span></div>`
    : "";
  const chips = p.stack.map((s) => `<span>${esc(s)}</span>`).join("");
  const links = p.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} \u2197</a>`).join("");
  return `<article class="card reveal"><span class="tag">${esc(p.tag)}</span><h3>${esc(p.title)}</h3>
    <p>${esc(p.summary)}</p><div class="metrics">${metrics}</div>${bars}
    <div class="chips">${chips}</div><div class="links">${links}</div></article>`;
}

function observe() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      e.target.querySelectorAll(".bar i").forEach((b) => (b.style.width = b.dataset.w + "%"));
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal:not(.in):not([data-o])").forEach((el) => { el.dataset.o = 1; io.observe(el); });
}

fetch("data/projects.json")
  .then((r) => r.json())
  .then((d) => {
    document.getElementById("projects").innerHTML = d.projects.map(projectCard).join("");
    document.getElementById("next").innerHTML = `<strong>Currently building:</strong> ${esc(d.next)}`;
  })
  .catch(() => {
    document.getElementById("projects").innerHTML = '<p>Projects could not be loaded. See <a href="https://github.com/frasheed-dev">github.com/frasheed-dev</a>.</p>';
  })
  .finally(observe);
observe();

