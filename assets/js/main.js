/* Shared header, footer, nav behaviour, reveal animations, product + blog cards. */
(function () {
  const S = window.SITE;
  const pages = [
    ["index.html", "Home"], ["profile.html", "Profile"], ["exports.html", "Exports"],
    ["imports.html", "Imports"], ["blogs.html", "Blogs"], ["contact.html", "Contact Us"]
  ];
  const current = (location.pathname.split("/").pop() || "index.html");
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  window.esc = esc;

  const logo = `<a class="brand" href="index.html" aria-label="${esc(S.name)} – home">
      <img class="brand-logo" src="assets/images/aksun-logo.png" alt="${esc(S.name)}" width="220" height="140"></a>`;

  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = `<div class="container nav-bar">${logo}
      <button class="nav-toggle" aria-expanded="false" aria-controls="primary-nav" aria-label="Open menu"><span></span><span></span><span></span></button>
      <nav id="primary-nav" aria-label="Primary"><ul>${pages.map(([h, t]) =>
        `<li><a href="${h}"${h === current ? ' aria-current="page"' : ""}>${t}</a></li>`).join("")}</ul></nav></div>`;
    const btn = header.querySelector(".nav-toggle");
    btn.addEventListener("click", () => {
      const open = header.classList.toggle("nav-open");
      btn.setAttribute("aria-expanded", open);
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && header.classList.contains("nav-open")) btn.click(); });
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 24);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    const contactLines = [
      `<p>${S.address.map(esc).join("<br>")}</p>`,
      S.phones.length ? `<p>${S.phones.map(p => `<a href="tel:${p.replace(/\s/g, "")}">${esc(p)}</a>`).join("<br>")}</p>` : "",
      S.email ? `<p><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></p>` : ""
    ].join("");
    footer.innerHTML = `<div class="container footer-grid">
      <div>${logo}<p class="footer-note">Kochi-based exporter connecting Indian manufacturers with buyers in the Middle East, Africa, Asia and beyond.</p></div>
      <div><h3>Explore</h3><ul>${pages.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul></div>
      <div><h3>Product groups</h3><ul>${window.CATEGORIES.map(c => `<li><a href="exports.html#${c.id}">${esc(c.name)}</a></li>`).join("")}</ul></div>
      <div><h3>Contact</h3>${contactLines}
        <p><a href="https://wa.me/${esc(S.whatsapp)}" target="_blank" rel="noopener">WhatsApp ${esc(S.phones[0])}</a></p>
        ${S.instagram ? `<p><a href="${esc(S.instagram)}" target="_blank" rel="noopener">Instagram</a></p>` : ""}
        <a class="btn btn-lime btn-sm" href="contact.html">Request a quote</a></div></div>
      <div class="container footer-base"><span>&copy; ${new Date().getFullYear()} ${esc(S.name)}. All rights reserved.</span><a href="https://wa.me/${esc(S.whatsapp)}" rel="noopener">WhatsApp us</a></div>`;
  }

  // Cards ---------------------------------------------------------
  window.productCard = (p) => `<article class="card product-card reveal" data-id="${p.id}">
      <div class="card-media">${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" width="400" height="300">` : window.artSVG(p.art)}</div>
      <div class="card-body"><span class="chip">${esc(window.CATEGORIES.find(c => c.id === p.cat).name)}</span>
        <h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p>
        <div class="card-actions"><button class="btn btn-ghost btn-sm" data-details="${p.id}">View Details</button>
        <a class="btn btn-primary btn-sm" href="contact.html?product=${encodeURIComponent(p.name)}">Request Quotation</a></div></div></article>`;

  window.blogCard = (b, featured) => `<article class="card blog-card reveal${featured ? " featured" : ""}">
      <div class="card-media">${b.image ? `<img src="${esc(b.image)}" alt="${esc(b.title)}" loading="lazy" width="400" height="300">` : window.artSVG(b.art)}</div>
      <div class="card-body">${b.category ? `<span class="chip">${esc(b.category)}</span>` : `<span class="chip">Article</span>`}
        ${b.date ? `<time datetime="${esc(b.date)}">${new Date(b.date + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}${b.readTime ? ` · ${esc(b.readTime)}` : ""}</time>` : ""}
        <h3>${esc(b.title)}</h3><p>${esc(b.intro)}</p>
        ${b.url ? `<a class="btn btn-ghost btn-sm" href="${esc(b.url)}"${/^https?:\/\//.test(b.url) ? ' target="_blank" rel="noopener"' : ""}>Read More <span aria-hidden="true">→</span></a>` : `<span class="btn btn-ghost btn-sm" aria-disabled="true" style="opacity:.6;cursor:default">Coming soon</span>`}</div></article>`;

  // Scroll reveal --------------------------------------------------
  window.observeReveal = (root) => {
    const els = (root || document).querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) { els.forEach(e => e.classList.add("in")); return; }
    const io = new IntersectionObserver((en) => en.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: .12 });
    els.forEach(e => io.observe(e));
  };

  // Home / generic mounts -----------------------------------------
  window.mountMedia = (el, art) => {
    el.innerHTML = window.artSVG(art);
  };
  document.querySelectorAll("[data-art]").forEach(el => window.mountMedia(el, el.dataset.art));
  const startSlideshow = (selector) => {
    const slides = Array.from(document.querySelectorAll(selector));
    if (!slides.length) return;
    let activeSlide = slides.findIndex(slide => slide.classList.contains("is-active"));
    if (activeSlide < 0) activeSlide = 0;
    const setActiveSlide = () => {
      slides.forEach((slide, index) => {
        const isActive = index === activeSlide;
        slide.classList.toggle("is-active", isActive);
        slide.setAttribute("aria-hidden", String(!isActive));
      });
    };
    setActiveSlide();
    if (slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    window.setInterval(() => {
      activeSlide = (activeSlide + 1) % slides.length;
      setActiveSlide();
    }, 6000);
  };
  startSlideshow(".hero-bg .hero-slide");
  const certificateTrack = document.querySelector(".certificate-track");
  if (certificateTrack && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const certificateGroup = certificateTrack.querySelector(".certificate-group");
    if (certificateGroup) {
      const clone = certificateGroup.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      clone.setAttribute("inert", "");
      clone.querySelectorAll("img").forEach(image => { image.alt = ""; });
      certificateTrack.appendChild(clone);
      certificateTrack.classList.add("is-moving");
      const certificateGallery = certificateTrack.closest(".certificate-gallery");
      certificateGallery.classList.add("is-moving");
      if ("IntersectionObserver" in window) {
        const certificateObserver = new IntersectionObserver(entries => {
          certificateGallery.classList.toggle("is-visible", entries[0].isIntersecting);
        }, { threshold: .1 });
        certificateObserver.observe(certificateGallery);
      } else {
        certificateGallery.classList.add("is-visible");
      }
    }
  }
  const officeTrack = document.querySelector(".office-photo-track");
  if (officeTrack && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const officeSlides = Array.from(officeTrack.querySelectorAll(".office-slide"));
    if (officeSlides.length > 1) {
      officeSlides.forEach(slide => {
        const clone = slide.cloneNode(true);
        clone.alt = "";
        clone.setAttribute("aria-hidden", "true");
        officeTrack.appendChild(clone);
      });
      officeTrack.classList.add("is-moving");
    }
  }
  const latest = document.getElementById("latest-blogs");
  if (latest) latest.innerHTML = window.BLOGS.slice(0, 3).map(b => window.blogCard(b)).join("");
  const blogGrid = document.getElementById("blog-grid");
  if (blogGrid) blogGrid.innerHTML = window.BLOGS.map((b, i) => window.blogCard(b, i === 0)).join("");
  const featured = document.getElementById("featured-categories");
  if (featured) {
    const art = { steel: "beam", timber: "timber", boards: "board", pipes: "pipes", hvac: "ac", raw: "aggregate" };
    const photos = {
      steel: { src: "assets/images/category-steel.jpg", alt: "Structural steel beams" },
      timber: { src: "assets/images/category-timber.jpg", alt: "Stacks of sawn timber" },
      boards: { src: "assets/images/category-boards-interior.jpg", alt: "Finished living room interior" },
      pipes: { src: "assets/images/category-pipes.jpg", alt: "Industrial pipes and valve fittings" },
      hvac: { src: "assets/images/category-hvac-electrical.jpg", alt: "Commercial HVAC condenser units" },
      raw: { src: "assets/images/category-raw-materials.jpg", alt: "Raw steel materials in storage" }
    };
    featured.innerHTML = window.CATEGORIES.map((c, i) => {
      const photo = photos[c.id];
      const media = photo
        ? `<img src="${esc(photo.src)}" alt="${esc(photo.alt)}" loading="lazy" decoding="async" width="800" height="600">`
        : window.artSVG(art[c.id]);
      return `<a class="cat-tile reveal" href="exports.html#${c.id}">
        <div class="card-media">${media}</div><div class="cat-meta"><span class="idx">0${i + 1}</span><h3>${esc(c.name)}</h3>
        <span class="count">${window.PRODUCTS.filter(p => p.cat === c.id).length} products</span></div></a>`;
    }).join("");
  }
  const brands = document.getElementById("brand-partners");
  if (brands) brands.innerHTML = window.BRANDS.map(g => `<div class="brand-group reveal">${g.image ? `<img class="brand-media" src="${esc(g.image)}" alt="${esc(g.group)}" loading="lazy" width="800" height="500">` : ""}<h3>${esc(g.group)}</h3>${g.names.length ? `<ul>${g.names.map(n => `<li>${esc(n)}</li>`).join("")}</ul>` : ""}${g.note ? `<p>${esc(g.note)}</p>` : ""}</div>`).join("");
  window.observeReveal();
})();
