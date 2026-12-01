/* Shared code for every page: header, footer, product cards, WhatsApp links
   and the colour preview switcher. Each page then runs its own script. */
const ZA = (() => {
  const CATS = [
    ["headlights", "Headlights"], ["bumpers", "Bumpers"],
    ["front-ends", "Front-ends"], ["bonnets", "Bonnets"], ["other", "Other parts"]
  ];
  const CAT_NAME = Object.fromEntries(CATS);
  const BRANDS = ["BMW", "Mercedes-Benz", "Volkswagen", "Land Rover"];
  const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isKnown = p => BRANDS.includes(p.brand);
  const fullName = p => isKnown(p) ? `${p.brand} ${p.model.split(" · ")[0]} ${p.title}` : p.title;
  const waLink = msg => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
  const partMsg = p => `Hi ${SITE.name}, I'm interested in the ${fullName(p)} (ref: ${p.id}). Is it available, and what is the price?`;
  const generalMsg = `Hi ${SITE.name}, I'm looking for a part.`;
  const count = fn => PRODUCTS.filter(fn).length;
  const page = document.body.dataset.page;

  const LOGO = `<svg class="mark" viewBox="0 0 48 32" aria-hidden="true">
      <path d="M4 8c0-3 2-5 5-5h17c9 0 16 6 18 13-2 7-9 13-18 13H9c-3 0-5-2-5-5z" fill="var(--accent)"/>
      <path d="M26 9c5 0 9 3 10.5 7C35 20 31 23 26 23" fill="none" stroke="var(--on-accent)" stroke-width="3" stroke-linecap="round"/>
      <path d="M10 11h9M10 16h12M10 21h9" stroke="var(--on-accent)" stroke-width="3" stroke-linecap="round"/>
    </svg>
    <span class="word"><b>ZA &amp; IMANI</b><small>Auto Parts</small></span>`;

  const NAV = [["home", "./", "Home"], ["parts", "parts.html", "Parts"], ["about", "about.html", "About us"], ["contact", "contact.html", "Contact"]];

  // Header
  const header = document.getElementById("site-header");
  if (header) {
    header.className = "top band";
    header.innerHTML = `
      <!-- Placeholder logo: replace with the client's final logo -->
      <a class="logo" href="./" aria-label="${esc(SITE.name)}, home">${LOGO}</a>
      <nav class="nav" id="nav" aria-label="Main">
        ${NAV.map(([k, href, label]) => `<a href="${href}"${k === page ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
      </nav>
      <a class="btn btn-accent" href="${waLink(generalMsg)}" target="_blank" rel="noopener">WhatsApp us</a>
      <button class="menu-btn" id="menu-btn" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span></button>`;
    const btn = document.getElementById("menu-btn"), nav = document.getElementById("nav");
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", open);
      nav.classList.toggle("open", open);
    });
  }

  // Footer
  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-foot band";
    footer.innerHTML = `
      <div class="foot-grid">
        <div class="foot-about">
          <a class="logo" href="./">${LOGO}</a>
          <p>Headlights, bumpers, bonnets and body parts for BMW, Mercedes-Benz, Volkswagen and Land Rover.</p>
        </div>
        <div><h4>Parts</h4>${CATS.filter(([k]) => count(p => p.category === k)).map(([k, l]) => `<a href="parts.html#${k}">${l}</a>`).join("")}</div>
        <div><h4>Company</h4><a href="about.html">About us</a><a href="contact.html">Contact</a><a href="parts.html">All parts</a></div>
        <div><h4>Get in touch</h4><p>${esc(SITE.phoneDisplay)}</p><p>${esc(SITE.email)}</p><p>${esc(SITE.hours)}</p></div>
      </div>
      <div class="foot-bottom">
        <span>© ${new Date().getFullYear()} ${esc(SITE.name)}</span>
        <span>Contact details shown are samples until the client's are added.</span>
      </div>`;
  }

  // Product card (used on Home, Parts and related parts)
  const card = p => `
    <article class="card">
      <a class="card-img" href="product.html#${esc(p.id)}" aria-label="View ${esc(fullName(p))}">
        <img src="images/thumbs/${esc(p.images[0])}" alt="${esc(fullName(p))}" loading="lazy">
        ${p.images.length > 1 ? `<span class="badge">${p.images.length} photos</span>` : ""}
      </a>
      <div class="card-body">
        <h3 class="brand"><a href="product.html#${esc(p.id)}">${esc(p.brand)}</a></h3>
        <p class="model">${esc(p.model)}</p>
        <p class="part">${esc(p.title)}</p>
        <p class="desc">${esc(p.text)}</p>
        <p class="note">${esc(p.note || SITE.defaultNote)}</p>
        <div class="card-foot">
          <a class="btn btn-accent" href="${waLink(partMsg(p))}" target="_blank" rel="noopener">WhatsApp</a>
          <a class="btn btn-line" href="product.html#${esc(p.id)}">Details</a>
        </div>
      </div>
    </article>`;

  // Any element with .wa-general gets the general WhatsApp link
  document.querySelectorAll(".wa-general").forEach(a => { a.href = waLink(generalMsg); a.target = "_blank"; a.rel = "noopener"; });

  // Colour preview switcher (remove once a palette is chosen)
  const root = document.documentElement;
  const sw = document.createElement("div");
  sw.className = "palette"; sw.setAttribute("role", "group"); sw.setAttribute("aria-label", "Colour options");
  sw.innerHTML = `<span>Colour option</span>
    <button data-p="red" aria-label="Option 1, workshop red"><i style="--c:#d4211c;--d:#16181b"></i>1</button>
    <button data-p="yellow" aria-label="Option 2, signal yellow"><i style="--c:#ffc20e;--d:#141414"></i>2</button>
    <button data-p="blue" aria-label="Option 3, xenon blue"><i style="--c:#0a5cff;--d:#0c1524"></i>3</button>`;
  document.body.appendChild(sw);
  const setPalette = name => {
    root.dataset.palette = name;
    sw.querySelectorAll("[data-p]").forEach(b => b.setAttribute("aria-pressed", b.dataset.p === name));
    try { localStorage.setItem("palette", name); } catch (e) {}
  };
  let saved = "red";
  try { saved = localStorage.getItem("palette") || "red"; } catch (e) {}
  setPalette(saved);
  sw.addEventListener("click", e => { const b = e.target.closest("[data-p]"); if (b) setPalette(b.dataset.p); });

  return { CATS, CAT_NAME, BRANDS, slug, esc, isKnown, fullName, waLink, partMsg, generalMsg, count, card };
})();
