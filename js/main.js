// Aribal Honey · Bee Queen Colony — draft site script

// Product catalog. Prices are placeholders until the owner confirms them.
const FLAVORS = [
  { id: "bee-queen-colony", name: "Bee Queen Colony", note: "Our signature raw blend", color: "#D98A0B" },
  { id: "orange-blossom", name: "Orange Blossom", note: "Bright and citrusy", color: "#E9A21A" },
  { id: "saw-palmetto", name: "Saw Palmetto", note: "Deep, bold, Southwest Florida", color: "#8A3F0E" },
  { id: "allergy-blend", name: "Allergy Blend", note: "A local favorite each spring", color: "#A45A12" },
  { id: "lee-county", name: "Lee County", note: "Wildflower from right here", color: "#B86A10" },
];

const SIZES = ["Squeeze bottle", "Small jar", "Medium jar", "Large jar"];

const PRODUCTS = [
  { id: "bqc-squeeze", name: "Bee Queen Colony squeeze bottle", flavor: "bee-queen-colony", size: "Squeeze bottle", detail: "Net wt 1 lb", img: "img/squeeze-bqc.jpg" },
  { id: "bqc-jar", name: "Bee Queen Colony jar", flavor: "bee-queen-colony", size: "Medium jar", detail: "Net wt 1 lb", img: "img/jar-bqc.jpg" },
  { id: "orange-blossom-squeeze", name: "Orange Blossom squeeze bottle", flavor: "orange-blossom", size: "Squeeze bottle", detail: "Easy pour, no drips", img: "img/squeeze-orange-blossom.jpg" },
  { id: "saw-palmetto-squeeze", name: "Saw Palmetto squeeze bottle", flavor: "saw-palmetto", size: "Squeeze bottle", detail: "Easy pour, no drips", img: "img/squeeze-saw-palmetto.jpg" },
  { id: "saw-palmetto-small", name: "Saw Palmetto small jar", flavor: "saw-palmetto", size: "Small jar", detail: "Classic mason jar", img: "img/halfpint-saw-palmetto.jpg" },
  { id: "saw-palmetto-large", name: "Saw Palmetto large jar", flavor: "saw-palmetto", size: "Large jar", detail: "Best value for the pantry", img: "img/quart-saw-palmetto.jpg" },
  { id: "allergy-blend-small", name: "Allergy Blend small jar", flavor: "allergy-blend", size: "Small jar", detail: "Classic mason jar", img: "img/halfpint-allergy-blend.jpg" },
  { id: "allergy-blend-medium", name: "Allergy Blend medium jar", flavor: "allergy-blend", size: "Medium jar", detail: "Tall mason jar", img: "img/pint-allergy-blend.jpg" },
  { id: "lee-county-medium", name: "Lee County medium jar", flavor: "lee-county", size: "Medium jar", detail: "Tall mason jar", img: "img/pint-lee-county.jpg" },
];

const PRICE_PLACEHOLDER = "$XX.XX";
const flavorName = (id) => (FLAVORS.find((f) => f.id === id) || {}).name || "";

// ---------- Nav ----------
(function nav() {
  const btn = document.querySelector(".menu-btn");
  if (!btn) return;
  const links = document.querySelectorAll(".mobile-menu a");
  btn.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    const step = Math.min(60, 400 / Math.max(links.length, 1));
    links.forEach((a, i) => { a.style.transitionDelay = open ? `${i * step}ms` : "0ms"; });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.body.classList.contains("menu-open")) btn.click();
  });
})();

// ---------- Scroll reveals ----------
(function reveals() {
  const els = document.querySelectorAll(".rise");
  if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach((el) => io.observe(el));
})();

// ---------- Tagline word reveal ----------
(function tagline() {
  const el = document.querySelector(".reveal-text");
  if (!el) return;
  const highlight = (el.dataset.highlight || "").split(",").map((s) => s.trim().toLowerCase());
  const lines = el.innerHTML.split(/<br\s*\/?>/i);
  el.innerHTML = lines.map((line) => line.trim().split(/\s+/).map((w) => {
    const clean = w.replace(/[^a-z]/gi, "").toLowerCase();
    return `<span class="w${highlight.includes(clean) ? " hl" : ""}">${w}</span>`;
  }).join(" ")).join("<br>");
  const words = [...el.querySelectorAll(".w")];
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { words.forEach((w) => w.classList.add("on")); return; }
  let ticking = false;
  const update = () => {
    const trigger = window.innerHeight * 0.7;
    words.forEach((w) => { if (w.getBoundingClientRect().top < trigger) w.classList.add("on"); });
    ticking = false;
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();

// ---------- Product cards ----------
function productCard(p) {
  return `
  <article class="product" data-flavor="${p.flavor}">
    <div class="pimg"><img src="${p.img}" alt="${p.name}, Aribal Honey raw unfiltered ${flavorName(p.flavor)} honey" loading="lazy" width="900" height="1350"></div>
    <div class="body">
      <div class="tags"><span class="tag caption-5">${flavorName(p.flavor)}</span><span class="tag caption-5">${p.size}</span></div>
      <h3 class="title-1">${p.name}</h3>
      <div class="row">
        <span class="body-6 muted">${p.detail}</span>
        <span class="price title-2 price-tbd" title="Placeholder until pricing is confirmed">${PRICE_PLACEHOLDER}</span>
      </div>
      <a class="btn btn-primary button-md" href="contact.html?product=${p.id}#order">Order this honey <i class="ph ph-arrow-right" aria-hidden="true"></i></a>
    </div>
  </article>`;
}

(function renderProducts() {
  const grid = document.querySelector("[data-products]");
  if (!grid) return;
  const limit = Number(grid.dataset.limit || 0);
  const list = limit ? PRODUCTS.filter((p, i, arr) => arr.findIndex((q) => q.flavor === p.flavor) === i).slice(0, limit) : PRODUCTS;
  grid.innerHTML = list.map(productCard).join("");

  const chips = document.querySelector("[data-chips]");
  if (!chips) return;
  chips.innerHTML = [`<button class="chip button-sm" aria-pressed="true" data-f="all">All honey</button>`]
    .concat(FLAVORS.map((f) => `<button class="chip button-sm" aria-pressed="false" data-f="${f.id}">${f.name}</button>`)).join("");
  const empty = document.querySelector("[data-empty]");
  chips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    chips.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
    let shown = 0;
    grid.querySelectorAll(".product").forEach((card) => {
      const show = b.dataset.f === "all" || card.dataset.flavor === b.dataset.f;
      card.classList.toggle("hidden", !show);
      if (show) shown++;
    });
    if (empty) empty.classList.toggle("show", shown === 0);
  });
})();

// ---------- Order form ----------
(function orderForm() {
  const form = document.querySelector("#order-form");
  if (!form) return;

  const productSel = form.querySelector("#product");
  const sizeSel = form.querySelector("#size");
  const flavorBox = form.querySelector(".flavor-pick");
  const preview = document.querySelector(".selected-product");

  productSel.innerHTML = `<option value="">Custom order, I will choose below</option>` +
    PRODUCTS.map((p) => `<option value="${p.id}">${p.name}</option>`).join("");
  sizeSel.innerHTML = `<option value="">Choose a size</option>` + SIZES.map((s) => `<option>${s}</option>`).join("");
  flavorBox.innerHTML = FLAVORS.map((f) => `
    <label class="caption-1"><input type="checkbox" name="flavors" value="${f.name}"> ${f.name}</label>`).join("");

  function applyProduct(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) { preview.hidden = true; return; }
    preview.hidden = false;
    preview.querySelector("img").src = p.img;
    preview.querySelector("img").alt = p.name;
    preview.querySelector("[data-name]").textContent = p.name;
    preview.querySelector("[data-meta]").textContent = `${flavorName(p.flavor)} · ${p.size} · ${PRICE_PLACEHOLDER}`;
    sizeSel.value = p.size;
    flavorBox.querySelectorAll("input").forEach((i) => { i.checked = i.value === flavorName(p.flavor); });
    clearError(sizeSel); clearError(flavorBox);
  }

  const params = new URLSearchParams(location.search);
  if (params.get("product")) { productSel.value = params.get("product"); applyProduct(productSel.value); }
  productSel.addEventListener("change", () => applyProduct(productSel.value));

  function fieldOf(el) { return el.closest(".field"); }
  function setError(el, msg) { const f = fieldOf(el); f.classList.add("invalid"); f.querySelector(".err").textContent = msg; }
  function clearError(el) { const f = fieldOf(el); if (f) f.classList.remove("invalid"); }
  form.addEventListener("input", (e) => clearError(e.target));
  form.addEventListener("change", (e) => clearError(e.target));

  function validate() {
    let ok = true;
    const name = form.querySelector("#name");
    const email = form.querySelector("#email");
    const phone = form.querySelector("#phone");
    const qty = form.querySelector("#qty");
    if (!name.value.trim()) { setError(name, "Please enter your name."); ok = false; }
    if (!email.value.trim()) { setError(email, "Please enter your email so we can confirm your order."); ok = false; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) { setError(email, "That email looks incomplete. Check for a typo."); ok = false; }
    if (phone.value.trim() && phone.value.replace(/\D/g, "").length < 10) { setError(phone, "Enter a 10 digit phone number, or leave it blank."); ok = false; }
    if (!flavorBox.querySelector("input:checked")) { setError(flavorBox, "Pick at least one flavor."); ok = false; }
    if (!sizeSel.value) { setError(sizeSel, "Choose a size."); ok = false; }
    if (!qty.value || Number(qty.value) < 1) { setError(qty, "Quantity must be at least 1."); ok = false; }
    return ok;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validate()) { const first = form.querySelector(".invalid input, .invalid select, .invalid textarea"); if (first) first.focus(); return; }
    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true; btn.textContent = "Sending your order";
    const data = new FormData(form);
    data.set("flavors", [...flavorBox.querySelectorAll("input:checked")].map((i) => i.value).join(", "));
    const endpoint = form.dataset.endpoint;
    try {
      if (endpoint) {
        const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error();
      } else {
        await new Promise((r) => setTimeout(r, 700)); // draft mode: no form backend connected yet
      }
      const first = (data.get("name") || "").toString().trim().split(" ")[0];
      document.querySelector("[data-success-name]").textContent = first;
      form.hidden = true;
      document.querySelector(".success").classList.add("show");
    } catch {
      btn.disabled = false; btn.textContent = "Send my order request";
      setError(form.querySelector("#notes"), "Your request did not send. Please call or text 239-994-5661 instead.");
    }
  });
})();

// Footer year
document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
