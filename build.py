#!/usr/bin/env python3
"""Generates the six static pages from shared parts.
Run `python3 build.py` after editing page copy below. Product, blog and company
details live in assets/js/data.js and assets/js/config.js (no rebuild needed)."""
import pathlib
ROOT = pathlib.Path(__file__).parent

HEAD = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{file}">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:type" content="website">
<meta name="theme-color" content="#102A27">
<link rel="icon" href="assets/icons/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Manrope:wght@600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/global.css"><link rel="stylesheet" href="assets/css/responsive.css">
<script type="application/ld+json">{{"@context":"https://schema.org","@type":"Organization","name":"Aksun International Pvt Ltd","address":{{"@type":"PostalAddress","streetAddress":"Second Floor, Door No. 66, 1150, Kalabhavan Rd., North Kaloor, Kaloor","addressLocality":"Kochi","addressRegion":"Kerala","postalCode":"682018","addressCountry":"IN"}}}}</script>
</head>
<body{bodycls}>
<a class="skip" href="#main">Skip to content</a>
<header id="site-header"></header>
<main id="main">
"""
FOOT = """</main>
<footer id="site-footer"></footer>
<script src="assets/js/config.js"></script><script src="assets/js/data.js"></script><script src="assets/js/art.js"></script>
<script src="assets/js/main.js"></script>{extra}
</body>
</html>
"""

def form(kind, button="Send enquiry", product_label="Product of Interest"):
    return f"""<form class="form" data-enquiry="{kind}" novalidate-disabled>
  <div class="field"><label for="{kind}-name">Name *</label><input id="{kind}-name" name="name" required autocomplete="name"></div>
  <div class="field"><label for="{kind}-company">Company Name</label><input id="{kind}-company" name="company" autocomplete="organization"></div>
  <div class="field"><label for="{kind}-country">Country *</label><input id="{kind}-country" name="country" required autocomplete="country-name"></div>
  <div class="field"><label for="{kind}-email">Email *</label><input id="{kind}-email" name="email" type="email" required autocomplete="email"></div>
  <div class="field"><label for="{kind}-phone">Phone</label><input id="{kind}-phone" name="phone" type="tel" autocomplete="tel"></div>
  <div class="field"><label for="{kind}-product">{product_label} *</label><select id="{kind}-product" name="product" required></select></div>
  <div class="field full"><label for="{kind}-qty">Quantity</label><input id="{kind}-qty" name="quantity" placeholder="e.g. 20 metric tons, 1 x 20ft container"></div>
  <div class="field full"><label for="{kind}-msg">Message</label><textarea id="{kind}-msg" name="message" placeholder="Specifications, destination port, timeline…"></textarea></div>
  <div class="hp" aria-hidden="true"><label>Website <input name="website" tabindex="-1" autocomplete="off"></label></div>
  <div class="form-status" role="status" aria-live="polite" tabindex="-1" hidden></div>
  <div class="field full"><button class="btn btn-primary" type="submit">{button}</button></div>
</form>""".replace(" novalidate-disabled", "")

def cta():
    return """<section class="cta-band"><div class="container"><h2>Ready to source from India?</h2>
<p class="lede" style="color:rgba(255,255,255,.85);margin:0 auto 2rem">Share your requirement and get a quotation within 24 hours.</p>
<div class="btn-row"><a class="btn btn-lime" href="contact.html">Request a Quote</a><a class="btn btn-outline" href="exports.html">Explore Exports</a></div></div></section>"""

def page(file, title, desc, body, extra="", bodycls=""):
    html = HEAD.format(title=title, desc=desc, file=file, bodycls=bodycls) + body + FOOT.format(extra=extra)
    (ROOT / file).write_text(html, encoding="utf-8")

def hero(title, lede, eyebrow):
    return f"""<section class="page-hero"><div class="container"><span class="eyebrow">{eyebrow}</span><h1>{title}</h1><p class="lede">{lede}</p></div></section>"""


# ---------------- HOME ----------------
page("index.html", "Aksun International – Import Export Company in Kochi, Kerala",
 "Aksun International Pvt Ltd, Kochi: connecting Indian manufacturers with buyers in the Middle East, Africa, Asia and beyond. Structural steel, timber, boards, pipes, electrical and more.",
 """<section class="hero"><div class="hero-bg" role="presentation">
<img class="hero-slide is-active" src="assets/images/hero-warehouse.jpg" alt="" fetchpriority="high" decoding="async">
<img class="hero-slide" src="assets/images/hero-office.jpg" alt="" decoding="async">
<img class="hero-slide" src="assets/images/hero-loading.jpg" alt="" decoding="async">
</div>
<div class="container"><span class="eyebrow" style="color:var(--lime)">Kochi · Kerala · India</span>
<h1>Connecting <em>India</em> to the World.</h1>
<p class="lede">Aksun links Indian manufacturers with buyers in the Middle East, Africa, Asia and beyond.</p>
<div class="btn-row"><a class="btn btn-lime" href="contact.html">Request a Quote</a><a class="btn btn-outline" href="exports.html">Explore Exports</a></div></div></section>

<section class="dark" style="padding-top:0"><div class="container"><div class="stats">
<div class="stat"><strong>Kochi, Kerala</strong><span>Headquarters and sourcing hub</span></div>
<div class="stat"><strong>6 groups · 31 products</strong><span>Steel, timber, boards, pipes, electrical and raw materials</span></div>
<div class="stat"><strong>8 export markets</strong><span>Middle East, Africa and Asia</span></div>
<div class="stat"><strong>24 hours</strong><span>Quotation turnaround</span></div></div></div></section>

<section><div class="container split"><div class="reveal"><span class="eyebrow">Who we are</span><h2>Your trusted partner in global trade.</h2>
<p class="lede">Aksun connects international buyers with reliable Indian manufacturers, handling sourcing, quality checks and shipping coordination.</p>
<p>Building materials come from established Indian brands, are quality-checked and are packed for shipping.</p>
<a class="btn btn-primary" href="profile.html">Read our profile</a></div>
<div class="frame reveal office-photo"><div class="office-photo-track">
<img class="office-slide" src="assets/images/aksun-office.png" alt="Aksun International office building in Kochi" loading="lazy" decoding="async">
<img class="office-slide" src="assets/images/hero-warehouse.jpg" alt="Timber packages arranged inside a warehouse" loading="lazy" decoding="async">
<img class="office-slide" src="assets/images/hero-office.jpg" alt="Aksun office building exterior with palm trees" loading="lazy" decoding="async">
<img class="office-slide" src="assets/images/hero-loading.jpg" alt="Wooden shipment being lifted for loading" loading="lazy" decoding="async">
<img class="office-slide" src="assets/images/industrial-products-collage.png" alt="Collage of pipes, fittings, and industrial materials" loading="lazy" decoding="async">
<img class="office-slide" src="assets/images/steel-products-collage.png" alt="Collage of steel pipes, beams, and construction materials" loading="lazy" decoding="async">
<img class="office-slide" src="assets/images/jotun-paint-pails.png" alt="Jotun paint pails packed for shipment" loading="lazy" decoding="async">
<img class="office-slide" src="assets/images/sunrock-insulation.png" alt="Sunrock insulation material bales in storage" loading="lazy" decoding="async">
<img class="office-slide" src="assets/images/brand-partners-board.jpg" alt="Collage of building material brand logos" loading="lazy" decoding="async">
</div></div></div></section>

<section class="white"><div class="container"><div class="section-head reveal"><span class="eyebrow">Export-ready building materials</span><h2>Everything a project needs, from one partner.</h2></div>
<div class="featured-cats" id="featured-categories"></div></div></section>

<section class="dark"><div class="container"><div class="section-head reveal"><span class="eyebrow">End-to-end logistics</span><h2>From Indian mills to your port.</h2></div>
<div class="steps"><div class="step reveal"><h3>Source</h3><p>Indian mills and manufacturers.</p></div><div class="step reveal"><h3>QC &amp; Pack</h3><p>Quality-checked and packed for shipping in Kochi.</p></div><div class="step reveal"><h3>Ship</h3><p>Sea freight to your destination.</p></div><div class="step reveal"><h3>Deliver</h3><p>Delivered to your port.</p></div></div></div></section>

<section class="photo-strip" aria-label="Operations"><div class="container grid grid-3"><div class="card-media reveal" data-art="pipes" data-photo="pipesRusty" data-w="800" data-alt="Pipes and fittings"></div><div class="card-media reveal" data-art="hollow" data-photo="warehouse" data-w="800" data-alt="Industrial warehouse interior"></div><div class="card-media reveal" data-art="ship" data-photo="port" data-w="800" data-alt="Export shipping port"></div></div>
<p class="container" style="font-size:.78rem;opacity:.6;margin-top:.8rem">Demo photographs via Unsplash (Zoshua Colah, engin akyurt, Eric Prouzet, Timelab, Fer Troulik). To be replaced with company photographs.</p></section>

<section><div class="container"><div class="section-head reveal"><span class="eyebrow">Brand partners</span><h2>Established brands, sourced for you.</h2></div>
<div class="brand-grid" id="brand-partners"></div></div></section>

<section class="white"><div class="container"><div class="section-head reveal"><span class="eyebrow">Export markets</span><h2>Where we ship.</h2></div><ul class="markets reveal"><li>UAE</li><li>Saudi Arabia</li><li>Oman</li><li>Qatar</li><li>Maldives</li><li>Sri Lanka</li><li>East Africa</li><li>Seychelles</li></ul></div></section>

<section><div class="container"><div class="section-head reveal" style="display:flex;justify-content:space-between;align-items:end;max-width:none;flex-wrap:wrap;gap:1rem"><div><span class="eyebrow">Insights</span><h2 style="margin:0">From our blog</h2></div><a class="btn btn-ghost" href="blogs.html">All articles</a></div>
<div class="grid grid-3" id="latest-blogs"></div></div></section>
""" + cta())

# ---------------- PROFILE ----------------
page("profile.html", "Company Profile – Aksun International Pvt Ltd, Kochi",
 "Aksun International Pvt Ltd is a Kochi-based import-export company connecting international buyers with reliable Indian manufacturers.",
 hero("Your trusted partner in global trade.", "Who we are, how we work and where we ship.", "Company profile") + f"""
<section><div class="container split"><div class="reveal"><span class="eyebrow">Introduction</span><h2>Aksun International Pvt Ltd</h2>
<p class="lede">An import-export company based in Kochi, Kerala, connecting international buyers with reliable Indian manufacturers.</p>
<p>We handle sourcing, quality checks and shipping coordination, so buyers in the Middle East, Africa, Asia and beyond can deal with one partner for multiple product categories. Kochi is our headquarters and sourcing hub.</p></div>
<div class="frame reveal" data-art="hollow" data-photo="warehouse" data-alt="Industrial warehouse" role="img" aria-label="Industrial warehouse"></div></div></section>

<section class="dark"><div class="container"><div class="section-head reveal"><span class="eyebrow">Why Aksun</span><h2>Four reasons buyers work with us.</h2></div><div class="grid grid-4"><div class="value reveal"><span class="n">01</span><h3>Direct manufacturer relationships</h3><p>Established Indian manufacturers and brands.</p></div><div class="value reveal"><span class="n">02</span><h3>Transparent pricing</h3><p>Clear prices and clear product specifications.</p></div><div class="value reveal"><span class="n">03</span><h3>Documentation &amp; logistics</h3><p>Export documentation and logistics support.</p></div><div class="value reveal"><span class="n">04</span><h3>One partner</h3><p>Multiple product categories from a single supplier.</p></div></div></div></section>

<section class="white"><div class="container"><div class="section-head reveal"><span class="eyebrow">How we work</span><h2>From requirement to delivery.</h2></div><div class="steps"><div class="step reveal"><h3>Share requirement</h3><p>Tell us the products, quantities and destination.</p></div><div class="step reveal"><h3>Quote &amp; sample</h3><p>We send a quotation and arrange samples.</p></div><div class="step reveal"><h3>Sourcing &amp; QC</h3><p>We source from manufacturers and check quality.</p></div><div class="step reveal"><h3>Ship &amp; track</h3><p>We coordinate shipping and keep you updated.</p></div></div></div></section>

<section><div class="container"><div class="section-head reveal"><span class="eyebrow">Product portfolio</span><h2>Six product groups.</h2></div>
<div class="grid grid-3"><div class="value reveal"><h3>Structural Steel Supply</h3><p>Beams, sections, bars, sheets, pipes, gratings, scaffolding, wire, mesh, roofing and pre-fabricated buildings.</p></div>
<div class="value reveal"><h3>Timber &amp; Wood</h3><p>Hardwood, pine, treated pine for decking, and plywood.</p></div>
<div class="value reveal"><h3>Boards, Paints &amp; Interior</h3><p>Gypsum and cement boards, paints, waterproofing, adhesives and grouts.</p></div>
<div class="value reveal"><h3>Pipes &amp; Water Systems</h3><p>PVC pipes and GFS tanks.</p></div>
<div class="value reveal"><h3>HVAC &amp; Electrical</h3><p>LG AC units and electrical systems.</p></div>
<div class="value reveal"><h3>Raw Materials</h3><p>Rock boulders, sand and aggregates.</p></div></div>
<p style="margin-top:2rem"><a class="btn btn-primary" href="exports.html">View export catalogue</a></p></div></section>

<section class="white"><div class="container"><div class="section-head reveal"><span class="eyebrow">Export markets</span><h2>Where we ship.</h2></div><ul class="markets reveal"><li>UAE</li><li>Saudi Arabia</li><li>Oman</li><li>Qatar</li><li>Maldives</li><li>Sri Lanka</li><li>East Africa</li><li>Seychelles</li></ul></div></section>
""" + cta())

# ---------------- EXPORTS ----------------
page("exports.html", "Exports – Product Catalogue | Aksun International",
 "Export catalogue: structural steel, timber and wood, boards and paints, pipes and water systems, HVAC and electrical, and raw materials from Kochi, India.",
 hero("Export catalogue.", "Structural steel, timber, boards, pipes, electrical and raw materials, ready to quote.", "Exports") + """
<section style="padding-top:0"><div class="toolbar"><div class="container toolbar-inner">
<div class="filters" id="filters" role="group" aria-label="Filter by category"></div>
<div class="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><label class="sr" for="search" style="position:absolute;left:-9999px">Search products</label><input id="search" type="search" placeholder="Search products…" autocomplete="off"></div></div></div>
<div class="container"><p id="result-count" aria-live="polite" style="font-size:.9rem;color:var(--green);font-weight:700"></p>
<div id="catalogue"></div>
<div class="note">Product photographs and technical specifications are added as they are verified. For grades, sizes, standards and packing, send an enquiry and we will confirm what can be supplied.</div></div></section>
<section class="white"><div class="container"><div class="section-head reveal"><span class="eyebrow">Brand partners</span><h2>Brands we supply.</h2></div><div class="brand-grid" id="brand-partners"></div></div></section>
<dialog id="product-dialog" aria-labelledby="dlg-title"><div class="modal"></div></dialog>
""" + cta(), extra='<script src="assets/js/exports.js"></script>')

# ---------------- IMPORTS ----------------
page("imports.html", "Imports & Sourcing | Aksun International",
 "Looking for a specific product? Submit your sourcing requirement to Aksun International, Kochi.",
 hero("Sourcing &amp; imports.", "Tell us what you need. We source it, check it and coordinate the shipping.", "Imports") + f"""
<section><div class="container"><div class="section-head reveal"><span class="eyebrow">How we work</span><h2>Four steps from requirement to delivery.</h2></div><div class="steps"><div class="step reveal"><h3>Share requirement</h3><p>Tell us the products, quantities and destination.</p></div><div class="step reveal"><h3>Quote &amp; sample</h3><p>We send a quotation and arrange samples.</p></div><div class="step reveal"><h3>Sourcing &amp; QC</h3><p>We source from manufacturers and check quality.</p></div><div class="step reveal"><h3>Ship &amp; track</h3><p>We coordinate shipping and keep you updated.</p></div></div></div></section>

<section class="white"><div class="container split" style="align-items:start"><div class="reveal"><span class="eyebrow">Sourcing request</span><h2>Looking for a Specific Product?</h2>
<p class="lede">International buyers and suppliers: share your requirement, or what you can supply. We review it and come back to you.</p>
<ul class="ticks"><li>Describe the product, quantity and destination</li><li>Suppliers can introduce products and terms</li><li>One partner for multiple product categories</li></ul></div>
<div class="reveal">""" + form("sourcing", "Submit sourcing request", "Product / Category") + """</div></div></section>
""" + cta(), extra='<script src="assets/js/forms.js"></script>')

# ---------------- BLOGS ----------------
page("blogs.html", "Blog – Steel, Timber & Export Insights | Aksun International",
 "Guides on structural steel, treated pine and how an export order moves, from Aksun International.",
 hero("Materials &amp; export, explained.", "Practical guides from our team. Articles are being published.", "Blog") + """
<section><div class="container"><div class="grid grid-3" id="blog-grid"></div></div></section>
""" + cta())

# ---------------- CONTACT ----------------
page("contact.html", "Contact Us – Aksun International, Kochi",
 "Contact Aksun International Pvt Ltd, Kaloor, Kochi, Kerala. Request a quote.",
 hero("Request a quote.", "Tell us the product, quantity and destination.", "Contact Us") + """
<section><div class="container split" style="align-items:start"><div class="reveal"><h2>Visit or message</h2>
<ul class="contact-list" id="contact-list"></ul>
<iframe class="map" title="Map showing Aksun International, Kaloor, Kochi" loading="lazy" referrerpolicy="no-referrer-when-downgrade" id="map"></iframe></div>
<div class="reveal"><h2>Business enquiry</h2>""" + form("contact") + """</div></div></section>
<section class="cta-band"><div class="container"><h2>Ready to source from India?</h2><p class="lede" style="color:rgba(255,255,255,.85);margin:0 auto">Get a quotation within 24 hours.</p></div></section>
""", extra='<script src="assets/js/contact.js"></script><script src="assets/js/forms.js"></script>')

# favicon
(ROOT / "assets/icons").mkdir(parents=True, exist_ok=True)
(ROOT / "assets/icons/favicon.svg").write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="8" fill="#102A27"/><circle cx="20" cy="20" r="12" fill="none" stroke="#C9DF8A" stroke-width="3"/><circle cx="20" cy="20" r="5" fill="#C9DF8A"/></svg>')
for d in ("assets/images", "assets/products"): (ROOT / d).mkdir(parents=True, exist_ok=True)
print("built")
