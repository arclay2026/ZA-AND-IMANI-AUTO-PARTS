{
  const CATS = [
    ["all", "All parts"], ["headlights", "Headlights"], ["bumpers", "Bumpers"],
    ["front-ends", "Front-ends"], ["bonnets", "Bonnets"], ["other", "Other"]
  ];
  const CAT_NAME = Object.fromEntries(CATS);
  const KNOWN_BRANDS = ["BMW", "Mercedes-Benz", "Volkswagen", "Land Rover"];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = id => document.getElementById(id);
  const isKnown = p => KNOWN_BRANDS.includes(p.brand);
  const fullName = p => isKnown(p) ? `${p.brand} ${p.model.split(" · ")[0]} ${p.title}` : p.title;
  const waLink = msg => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
  const partMsg = p => `Hi ${SITE.name}, I'm interested in the ${fullName(p)} (ref: ${p.id}). Is it available, and what is the price?`;

  const state = { cat: "all", brand: "all", q: "" };

  // General WhatsApp buttons
  document.querySelectorAll(".wa-general").forEach(a => {
    a.href = waLink(`Hi ${SITE.name}, I'm looking for a part.`);
  });

  // Stats
  const brandCount = KNOWN_BRANDS.filter(b => PRODUCTS.some(p => p.brand === b)).length;
  const headCount = PRODUCTS.filter(p => p.category === "headlights").length;
  $("stats").innerHTML = [
    ["Parts in stock", PRODUCTS.length], ["Headlights", headCount],
    ["Car brands", brandCount], ["Categories", CATS.length - 1]
  ].map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");

  // Photo strip
  const featured = ["range-rover-sport-headlight", "mercedes-gle-headlights", "bmw-1-series-f40-m-sport-bumper", "vw-polo-gti-headlight"];
  $("strip").innerHTML = featured.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean)
    .map(p => `<img src="images/thumbs/${esc(p.images[0])}" alt="" loading="eager">`).join("");

  // Category chips
  const renderChips = () => {
    $("chips").innerHTML = CATS.map(([k, label]) => {
      const n = k === "all" ? PRODUCTS.length : PRODUCTS.filter(p => p.category === k).length;
      if (!n) return "";
      return `<button class="chip" role="tab" data-cat="${k}" aria-selected="${state.cat === k}">${esc(label)}<span>${n}</span></button>`;
    }).join("");
  };
  $("chips").addEventListener("click", e => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    state.cat = b.dataset.cat;
    renderChips(); render();
  });

  // Brand select
  $("brand").innerHTML = `<option value="all">All car brands</option>` +
    KNOWN_BRANDS.filter(b => PRODUCTS.some(p => p.brand === b))
      .map(b => `<option value="${esc(b)}">${esc(b)}</option>`).join("") +
    `<option value="other">Other / ask us</option>`;
  $("brand").addEventListener("change", e => { state.brand = e.target.value; render(); });
  $("q").addEventListener("input", e => { state.q = e.target.value.trim().toLowerCase(); render(); });

  const matches = p => {
    if (state.cat !== "all" && p.category !== state.cat) return false;
    if (state.brand === "other" && isKnown(p)) return false;
    if (state.brand !== "all" && state.brand !== "other" && p.brand !== state.brand) return false;
    if (state.q) {
      const hay = [p.brand, p.model, p.title, p.text, CAT_NAME[p.category]].join(" ").toLowerCase();
      return state.q.split(/\s+/).every(w => hay.includes(w));
    }
    return true;
  };

  const card = p => `
    <article class="card">
      <button class="card-img" data-open="${esc(p.id)}" aria-label="View photos of ${esc(fullName(p))}">
        <img src="images/thumbs/${esc(p.images[0])}" alt="${esc(fullName(p))}" loading="lazy">
        ${p.images.length > 1 ? `<span class="badge">${p.images.length} photos</span>` : ""}
      </button>
      <div class="card-body">
        <h3 class="brand">${esc(p.brand)}</h3>
        <p class="model">${esc(p.model)}</p>
        <p class="part">${esc(p.title)}</p>
        <p class="desc">${esc(p.text)}</p>
        <p class="note">${esc(p.note || SITE.defaultNote)}</p>
        <div class="card-foot"><a class="btn btn-accent" href="${waLink(partMsg(p))}" target="_blank" rel="noopener">Enquire on WhatsApp</a></div>
      </div>
    </article>`;

  const render = () => {
    const list = PRODUCTS.filter(matches);
    $("grid").innerHTML = list.map(card).join("");
    $("empty").hidden = list.length > 0;
    $("count").textContent = `Showing ${list.length} of ${PRODUCTS.length} parts`;
  };

  // Product dialog
  const modal = $("modal"), track = $("m-track");
  const openProduct = id => {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    track.innerHTML = p.images.map((src, i) =>
      `<img src="images/products/${esc(src)}" alt="${esc(fullName(p))}, photo ${i + 1} of ${p.images.length}">`).join("");
    $("m-prev").hidden = $("m-next").hidden = p.images.length < 2;
    $("m-cat").textContent = CAT_NAME[p.category];
    $("m-brand").textContent = p.brand;
    $("m-model").textContent = p.model;
    $("m-text").textContent = p.text;
    $("m-note").textContent = p.note || SITE.defaultNote;
    $("m-wa").href = waLink(partMsg(p));
    $("m-phone").textContent = `Or call ${SITE.phoneDisplay} · ref ${p.id}`;
    if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
    track.scrollLeft = 0;
  };
  const closeModal = () => modal.close ? modal.close() : modal.removeAttribute("open");
  const step = dir => track.scrollBy({ left: dir * track.clientWidth, behavior: "smooth" });
  $("grid").addEventListener("click", e => {
    const b = e.target.closest("[data-open]");
    if (b) openProduct(b.dataset.open);
  });
  $("m-close").addEventListener("click", closeModal);
  $("m-prev").addEventListener("click", () => step(-1));
  $("m-next").addEventListener("click", () => step(1));
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  modal.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  // Contact info
  $("info").innerHTML = [
    ["WhatsApp", SITE.phoneDisplay], ["Phone", SITE.phoneDisplay], ["Email", SITE.email],
    ["Address", SITE.address], ["Hours", SITE.hours]
  ].map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
  $("yr").textContent = new Date().getFullYear();

  // Colour preview switcher (remove once a palette is chosen)
  const root = document.documentElement;
  const setPalette = name => {
    root.dataset.palette = name;
    document.querySelectorAll(".palette [data-p]").forEach(b => b.setAttribute("aria-pressed", b.dataset.p === name));
    try { localStorage.setItem("palette", name); } catch (e) {}
  };
  let saved = "red";
  try { saved = localStorage.getItem("palette") || "red"; } catch (e) {}
  setPalette(saved);
  document.querySelectorAll(".palette [data-p]").forEach(b => b.addEventListener("click", () => setPalette(b.dataset.p)));

  renderChips();
  render();
}
