/* Exports catalogue: category sections, filter, search, details modal. */
(function () {
  const root = document.getElementById("catalogue");
  if (!root) return;
  const filters = document.getElementById("filters");
  const search = document.getElementById("search");
  const dialog = document.getElementById("product-dialog");
  let active = "all";

  filters.innerHTML = [{ id: "all", name: "All products" }].concat(window.CATEGORIES)
    .map(c => `<button type="button" class="filter" data-cat="${c.id}" aria-pressed="${c.id === "all"}">${window.esc(c.name)}</button>`).join("");

  function render() {
    const q = search.value.trim().toLowerCase();
    let html = "", total = 0;
    window.CATEGORIES.forEach(c => {
      if (active !== "all" && active !== c.id) return;
      const items = window.PRODUCTS.filter(p => p.cat === c.id && (!q || (p.name + " " + p.desc + " " + p.uses).toLowerCase().includes(q)));
      if (!items.length) return;
      total += items.length;
      html += `<section class="cat-section" id="${c.id}" aria-labelledby="h-${c.id}"><h2 id="h-${c.id}">${window.esc(c.name)} <small>${items.length} product${items.length > 1 ? "s" : ""}</small></h2>
        <div class="grid grid-3">${items.map(window.productCard).join("")}</div></section>`;
    });
    root.innerHTML = total ? html : `<div class="empty"><h3>No products match “${window.esc(q)}”</h3><p>Can't find what you need? We source to order.</p><a class="btn btn-primary" href="contact.html">Send a sourcing request</a></div>`;
    document.getElementById("result-count").textContent = `${total} product${total === 1 ? "" : "s"} shown`;
    window.observeReveal(root);
  }

  filters.addEventListener("click", (e) => {
    const b = e.target.closest(".filter"); if (!b) return;
    active = b.dataset.cat;
    filters.querySelectorAll(".filter").forEach(x => x.setAttribute("aria-pressed", x === b));
    render();
  });
  search.addEventListener("input", render);

  root.addEventListener("click", (e) => {
    const b = e.target.closest("[data-details]"); if (!b) return;
    const p = window.PRODUCTS.find(x => x.id === b.dataset.details);
    const cat = window.CATEGORIES.find(c => c.id === p.cat).name;
    dialog.querySelector(".modal").innerHTML = `
      <div class="card-media">${p.image ? `<img src="${window.esc(p.image)}" alt="${window.esc(p.name)}">` : window.artSVG(p.art)}</div>
      <div class="modal-body"><span class="chip">${window.esc(cat)}</span><h2 id="dlg-title" style="font-size:1.8rem">${window.esc(p.name)}</h2>
        <p>${window.esc(p.desc)}</p>
        ${p.uses ? `<p><strong>Typical uses:</strong> ${window.esc(p.uses)}</p>` : ""}
        ${p.specs.length ? `<table class="spec">${p.specs.map(s => `<tr><td>${window.esc(s[0])}</td><td>${window.esc(s[1])}</td></tr>`).join("")}</table>`
          : `<p class="note">Technical specifications, grades and standards are supplied on request. Tell us your requirement and we will confirm what can be offered.</p>`}
        <div class="btn-row" style="margin-top:1.4rem"><a class="btn btn-primary" href="contact.html?product=${encodeURIComponent(p.name)}">Request Quotation</a></div></div>
      <button class="modal-close" aria-label="Close details" type="button">×</button>`;
    dialog.showModal();
  });
  dialog.addEventListener("click", (e) => { if (e.target === dialog || e.target.closest(".modal-close")) dialog.close(); });

  render();
  if (location.hash) setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView(), 50);
})();
