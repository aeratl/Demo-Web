/* Enquiry forms. Delivery is real or clearly disabled – never faked.
   1. SITE.formEndpoint set  -> POST JSON to it; success only on a 2xx response.
   2. else SITE.email set    -> opens the visitor's mail app with the enquiry pre-filled (labelled as such).
   3. else                   -> form is disabled with an honest notice. */
(function () {
  const S = window.SITE;
  document.querySelectorAll("form[data-enquiry]").forEach(form => {
    const status = form.querySelector(".form-status");
    const submit = form.querySelector("[type=submit]");
    const kind = form.dataset.enquiry;

    // Product dropdown
    const sel = form.querySelector("select[name=product]");
    if (sel) {
      const opts = window.CATEGORIES.map(c => `<optgroup label="${window.esc(c.name)}">${window.PRODUCTS.filter(p => p.cat === c.id).map(p => `<option>${window.esc(p.name)}</option>`).join("")}</optgroup>`).join("");
      sel.innerHTML = `<option value="">Select a product…</option>${opts}<option>Other / not listed</option>`;
      const pre = new URLSearchParams(location.search).get("product");
      if (pre) { if (![...sel.options].some(o => o.value === pre || o.text === pre)) sel.add(new Option(pre, pre)); sel.value = pre; }
    }

    const show = (cls, msg) => { status.hidden = false; status.className = "form-status " + cls; status.textContent = msg; status.focus?.(); };
    if (!S.formEndpoint && !S.email) {
      show("info", "Online submission is being connected. In the meantime please message us on WhatsApp: " + S.phones[0] + ".");
      submit.disabled = true;
      const wa = document.createElement("a"); wa.className = "btn btn-lime"; wa.rel = "noopener"; wa.target = "_blank";
      wa.href = "https://wa.me/" + S.whatsapp; wa.textContent = "Chat on WhatsApp"; wa.style.marginTop = ".8rem"; wa.style.display = "flex";
      status.appendChild(wa);
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (form.querySelector(".hp input").value) return; // honeypot
      const data = Object.fromEntries(new FormData(form)); delete data.website;
      data._form = kind; data._site = S.name; data._sent_at = new Date().toISOString();

      if (S.formEndpoint) {
        submit.disabled = true; submit.textContent = "Sending…";
        try {
          const r = await fetch(S.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
          if (!r.ok) throw new Error("HTTP " + r.status);
          form.reset(); show("ok", "Thank you – your enquiry has been sent. We will reply by email.");
        } catch (err) {
          show("err", "Sorry, we could not send your enquiry. Please try again" + (S.email ? " or email " + S.email : "") + ".");
        } finally { submit.disabled = false; submit.textContent = "Send enquiry"; }
      } else if (S.email) {
        const body = Object.entries(data).filter(([k]) => !k.startsWith("_")).map(([k, v]) => `${k}: ${v}`).join("\n");
        location.href = `mailto:${S.email}?subject=${encodeURIComponent("Enquiry – " + (data.product || kind))}&body=${encodeURIComponent(body)}`;
        show("info", "Your email app should now open with the enquiry filled in. Please press Send there to complete it.");
      }
    });
  });
})();
