#!/usr/bin/env python3
"""Generates the six static pages from shared parts.
Run `python3 build.py` after editing page copy below. Product, blog and company
details live in assets/js/data.js and assets/js/config.js (no rebuild needed)."""
import pathlib
ROOT = pathlib.Path(__file__).parent

CREDENTIAL_ICON = """<span class="credential-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.75h8l4 4v7.5"></path><path d="M14 4v4h4"></path><path d="M8.5 12h6M8.5 15h4"></path><circle cx="16.5" cy="17" r="3.25"></circle><path d="m14.7 19.7-.7 2 2.5-1 2.5 1-.7-2"></path><path d="M6 7.5v13h5"></path></svg></span>"""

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
<link rel="icon" href="assets/images/aksun-logo.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@600;700;800&family=Newsreader:wght@600&display=swap" rel="stylesheet">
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
 f"""<section class="hero"><div class="hero-bg" role="presentation">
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

<section class="credential-section credential-section-compact"><div class="container">
<div class="section-head reveal"><span class="eyebrow">Company credentials</span><h2>Recognised &amp; Registered</h2></div>
<div class="grid grid-3 credential-grid">
<article class="value credential-card credential-summary-card reveal">{CREDENTIAL_ICON}<div class="credential-card-copy"><h3>MSME Registered</h3><ul class="credential-summary"><li>Government of India</li><li>Micro Enterprise</li></ul></div></article>
<article class="value credential-card credential-summary-card reveal">{CREDENTIAL_ICON}<div class="credential-card-copy"><h3>Nippon Paint</h3><ul class="credential-summary"><li>Authorised Distributor</li><li>Maldives Region | 2026–2027</li></ul></div></article>
<article class="value credential-card credential-summary-card reveal">{CREDENTIAL_ICON}<div class="credential-card-copy"><h3>FIEO Registered</h3><ul class="credential-summary"><li>Registered Merchant Exporter</li><li>Federation of Indian Export Organisations</li></ul></div></article>
</div></div></section>

<section class="white"><div class="container"><div class="section-head reveal"><span class="eyebrow">Export-ready building materials</span><h2>Everything a project needs, from one partner.</h2></div>
<div class="featured-cats" id="featured-categories"></div></div></section>

<section class="dark"><div class="container"><div class="section-head reveal"><span class="eyebrow">End-to-end logistics</span><h2>From Indian mills to your port.</h2></div>
<div class="steps"><div class="step reveal"><h3>Source</h3><p>Indian mills and manufacturers.</p></div><div class="step reveal"><h3>QC &amp; Pack</h3><p>Quality-checked and packed for shipping in Kochi.</p></div><div class="step reveal"><h3>Ship</h3><p>Sea freight to your destination.</p></div><div class="step reveal"><h3>Deliver</h3><p>Delivered to your port.</p></div></div></div></section>

<section><div class="container"><div class="section-head reveal"><span class="eyebrow">Brand partners</span><h2>Established brands, sourced for you.</h2></div>
<div class="brand-grid" id="brand-partners"></div></div></section>

<section class="white"><div class="container"><div class="section-head reveal"><span class="eyebrow">Export markets</span><h2>Where we ship.</h2></div><ul class="markets reveal"><li>UAE</li><li>Saudi Arabia</li><li>Oman</li><li>Qatar</li><li>Maldives</li><li>Sri Lanka</li><li>East Africa</li><li>Seychelles</li></ul></div></section>

<section><div class="container"><div class="section-head reveal" style="display:flex;justify-content:space-between;align-items:end;max-width:none;flex-wrap:wrap;gap:1rem"><div><span class="eyebrow">Insights</span><h2 style="margin:0">From our blog</h2></div><a class="btn btn-ghost" href="blogs.html">All articles</a></div>
<div class="grid grid-3" id="latest-blogs"></div></div></section>
""" + cta())

# ---------------- PROFILE ----------------
page("profile.html", "Company Profile – Aksun International Pvt Ltd, Kochi",
 "Aksun International Pvt Ltd is a Kochi-based import-export company connecting international buyers with reliable Indian manufacturers.",
 hero("Your trusted partner in global trade.", "Who we are, how we work and where we ship.", "Company profile").replace('class="page-hero"', 'class="page-hero profile-hero"') + f"""
<section><div class="container split"><div class="reveal"><span class="eyebrow">Introduction</span><h2>Aksun International Pvt Ltd</h2>
<p class="lede">An import-export company based in Kochi, Kerala, connecting international buyers with reliable Indian manufacturers.</p>
<p>We handle sourcing, quality checks and shipping coordination, so buyers in the Middle East, Africa, Asia and beyond can deal with one partner for multiple product categories. Kochi is our headquarters and sourcing hub.</p></div>
<div class="frame reveal"><img src="assets/images/company-introduction.png" alt="Aksun International office building in Kochi" loading="lazy" decoding="async"></div></div></section>

<section class="credential-section"><div class="container">
<div class="section-head reveal"><span class="eyebrow">Company credentials</span><h2>Certifications, Registrations &amp; Partnerships</h2></div>
<div class="grid grid-3 credential-grid">
<article class="value credential-card credential-detail reveal">
<div class="credential-card-heading">{CREDENTIAL_ICON}<h3>Udyam / MSME Registration</h3></div>
<dl class="credential-facts">
<div><dt>Registration Authority</dt><dd>Ministry of Micro, Small and Medium Enterprises, Government of India</dd></div>
<div><dt>Enterprise</dt><dd>Aksun International Private Limited</dd></div>
<div><dt>Udyam Registration Number</dt><dd>UDYAM-KL-02-0156861</dd></div>
<div><dt>Enterprise Classification</dt><dd>Micro Enterprise</dd></div>
<div><dt>Major Activity</dt><dd>Manufacturing</dd></div>
<div><dt>Registration Date</dt><dd>21 May 2026</dd></div>
<div><dt>Incorporation Date</dt><dd>18 May 2026</dd></div>
</dl></article>
<article class="value credential-card credential-detail reveal">
<div class="credential-card-heading">{CREDENTIAL_ICON}<h3>Nippon Paint – Authorised Distributor</h3></div>
<dl class="credential-facts">
<div><dt>Brand</dt><dd>Nippon Paint</dd></div>
<div><dt>Company</dt><dd>Aksun International Private Limited</dd></div>
<div><dt>Authorisation</dt><dd>Authorised Distributor</dd></div>
<div><dt>Territory</dt><dd>Maldives Region</dd></div>
<div><dt>Validity</dt><dd>2026–2027</dd></div>
<div><dt>Issued by</dt><dd>Nippon Paint</dd></div>
<div><dt>Signatory</dt><dd>Mark Titus, President – Decorative Coatings Business</dd></div>
</dl></article>
<article class="value credential-card credential-detail reveal">
<div class="credential-card-heading">{CREDENTIAL_ICON}<h3>FIEO – Registration Cum Membership Certificate</h3></div>
<dl class="credential-facts">
<div><dt>Organisation</dt><dd>Federation of Indian Export Organisations (FIEO)</dd></div>
<div><dt>Registration Number</dt><dd>RCMC/FIEO/18608/2026-2027</dd></div>
<div><dt>IEC Number</dt><dd>ABFCA7196L</dd></div>
<div><dt>Registration Category</dt><dd>Merchant Exporter</dd></div>
<div><dt>Issue Date</dt><dd>02 September 2026</dd></div>
<div><dt>Valid Until</dt><dd>31 March 2027</dd></div>
<div class="credential-product-categories"><dt>Registered Product Categories</dt><dd><ul class="credential-products"><li>Engineering and Engineering Products</li><li>Machinery</li><li>Cashew Products</li><li>Coir Products</li></ul></dd></div>
</dl></article>
</div></div></section>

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
 hero("Export catalogue.", "Structural steel, timber, boards, pipes, electrical and raw materials, ready to quote.", "Exports").replace('class="page-hero"', 'class="page-hero exports-hero"') + """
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
 hero("Sourcing &amp; imports.", "Tell us what you need. We source it, check it and coordinate the shipping.", "Imports").replace('class="page-hero"', 'class="page-hero imports-hero"') + f"""
<section><div class="container"><div class="section-head reveal"><span class="eyebrow">How we work</span><h2>Four steps from requirement to delivery.</h2></div><div class="steps"><div class="step reveal"><h3>Share requirement</h3><p>Tell us the products, quantities and destination.</p></div><div class="step reveal"><h3>Quote &amp; sample</h3><p>We send a quotation and arrange samples.</p></div><div class="step reveal"><h3>Sourcing &amp; QC</h3><p>We source from manufacturers and check quality.</p></div><div class="step reveal"><h3>Ship &amp; track</h3><p>We coordinate shipping and keep you updated.</p></div></div></div></section>

<section class="white"><div class="container split" style="align-items:start"><div class="reveal"><span class="eyebrow">Sourcing request</span><h2>Looking for a Specific Product?</h2>
<p class="lede">International buyers and suppliers: share your requirement, or what you can supply. We review it and come back to you.</p>
<ul class="ticks"><li>Describe the product, quantity and destination</li><li>Suppliers can introduce products and terms</li><li>One partner for multiple product categories</li></ul></div>
<div class="reveal">""" + form("sourcing", "Submit sourcing request", "Product / Category") + """</div></div></section>
""" + cta(), extra='<script src="assets/js/forms.js"></script>')

# ---------------- BLOGS ----------------
page("blogs.html", "Blog – Steel, Timber & Export Insights | Aksun International",
 "Guides on structural steel, treated pine and how an export order moves, from Aksun International.",
 hero("Materials &amp; export, explained.", "Practical guides from our team. Articles are being published.", "Blog").replace('class="page-hero"', 'class="page-hero blogs-hero"') + """
<section><div class="container"><div class="grid grid-3" id="blog-grid"></div></div></section>
""" + cta())

# ---------------- BLOG ARTICLES ----------------
def article(file, title, category, body, source_name, source_url, image):
    page(file, title + " | Aksun International",
         title + ".",
         hero(category, "21 December 2026 · 4 min read", "Insights") +
         f"""<section><article class="container article-layout">
<header class="article-header"><h1>{title}</h1></header>
<img class="article-cover" src="{image}" alt="{title}" width="1200" height="675">
<div class="article-body">{body}</div>
<div class="article-source">Source: <a href="{source_name and source_url}" target="_blank" rel="noopener">{source_name}</a></div>
</article></section>""" + cta())

article("blog-india-global-trade-partnerships.html",
"India’s Expanding Global Trade Partnerships: New Opportunities for Exporters",
"Global Trade",
"""<p>India has taken significant steps to expand its international trade relationships in December 2026, creating new opportunities for businesses looking to participate in global markets.</p>
<p>According to India’s Press Information Bureau, the country concluded negotiations for a Comprehensive Economic Partnership Agreement (CEPA) with Canada, announced an interim trade agreement with the United States, and signed a Free Trade Agreement with the European Union.</p>
<p>India’s goods and services exports reached an estimated US$863.1 billion in FY 2025–26. Exports during April–November 2026–27 were estimated at US$645.07 billion, representing 15.26% growth compared with the corresponding period.</p>
<h2>What does this mean for exporters?</h2>
<ul><li>Potentially improved access to international markets.</li><li>New opportunities for agricultural and manufactured products.</li><li>Greater scope for international business partnerships.</li><li>Opportunities for MSMEs to explore overseas customers.</li><li>Increased importance of quality standards and export documentation.</li></ul>
<h2>The road ahead</h2>
<p>Trade agreements can create new opportunities, but businesses must understand product-specific tariff rules, certification requirements, logistics costs and destination-market regulations before entering new markets.</p>
<p>For Indian exporters and international trading companies, staying informed about these developments is essential to building sustainable global business relationships.</p>
<p><em>Source: Government of India’s Press Information Bureau, 18 December 2026.</em></p>""",
"Government of India’s Press Information Bureau",
"https://www.pib.gov.in/PressReleasePage.aspx?PRID=2351489&lang=2&reg=48",
"assets/images/blog-global-trade-partnerships.jpg")

article("blog-india-steel-europe.html",
"India’s Steel Trade with Europe: New Developments in Export Quotas and Metal Scrap",
"Steel Industry",
"""<p>India’s steel industry is entering an important phase in its trade relationship with the European Union, following recent developments involving steel export quotas and metal scrap regulations.</p>
<p>In December 2026, India secured a country-specific steel export quota of approximately 1.94 million tonnes under the EU’s new steel import framework. This is higher than the 1.64 million tonnes reflected in the India-EU trade agreement text.</p>
<p>Another important development is the European Union’s approval of exports of ferrous scrap and other recyclable metal materials to India.</p>
<h2>Why is this important?</h2>
<p>Steel scrap is an important raw material for steel production, particularly for recycling-based manufacturing. Continued access to international scrap supplies can support manufacturers that depend on imported raw materials.</p>
<p>The developments also highlight the importance of understanding the EU’s Carbon Border Adjustment Mechanism (CBAM), which requires relevant emissions information for covered imported goods.</p>
<h2>What should businesses watch?</h2>
<ul><li>Changes in steel import and export quotas.</li><li>International steel prices and raw material availability.</li><li>Scrap metal sourcing and recycling opportunities.</li><li>Carbon reporting and compliance requirements.</li><li>Changes in European import regulations.</li></ul>
<h2>Conclusion</h2>
<p>India’s steel trade relationship with Europe is evolving. For manufacturers, suppliers and international traders, understanding these regulatory and market changes will be important when planning future sourcing and export activities.</p>
<p><em>Sources: Business Standard, 16 December 2026; Reuters, 16 December 2026.</em></p>""",
"Business Standard",
"https://www.business-standard.com/economy/news/india-secures-higher-steel-export-quota-under-eu-fta-opens-talks-on-cbam-126121601375_1.html",
"assets/images/blog-india-steel-europe.jpg")

article("blog-global-shipping-2027.html",
"Global Shipping and Supply Chains in 2027: What International Traders Should Prepare For",
"Shipping &amp; Logistics",
"""<p>International shipping remains one of the most important factors influencing global trade. As 2026 comes to a close, businesses are looking ahead to another year of changing logistics conditions and supply-chain challenges.</p>
<p>According to the United Nations Conference on Trade and Development (UNCTAD), global maritime trade is projected to record zero growth in 2026, following 1.9% growth in 2025.</p>
<p>Disruptions along major shipping routes and maritime chokepoints have contributed to longer journeys, increased fuel costs, port congestion and freight-rate volatility.</p>
<p>Maersk’s December 2026 outlook also highlights potential supply-chain disruptions that businesses should monitor as they prepare for 2027.</p>
<h2>How can shipping disruptions affect businesses?</h2>
<ol><li><strong>Delivery schedules:</strong> Longer routes can increase transportation time.</li><li><strong>Freight costs:</strong> Higher fuel consumption and operational expenses can affect shipping prices.</li><li><strong>Product availability:</strong> Delays can affect the availability of imported raw materials and finished goods.</li><li><strong>Business planning:</strong> Uncertain delivery schedules make inventory management more challenging.</li></ol>
<h2>How can international traders prepare?</h2>
<ul><li>Plan shipments with realistic delivery timelines.</li><li>Maintain communication with suppliers and logistics partners.</li><li>Evaluate alternative shipping routes where practical.</li><li>Monitor freight rates and port conditions.</li><li>Maintain appropriate inventory for essential products.</li></ul>
<h2>Looking towards 2027</h2>
<p>Supply-chain resilience will remain an important consideration for international businesses. Companies that monitor logistics developments and plan their sourcing and shipping operations carefully will be better prepared to manage uncertainty.</p>
<p><em>Sources: UNCTAD Review of Maritime Transport 2026, 26 November 2026; Maersk, 2 December 2026.</em></p>""",
"UNCTAD",
"https://unctad.org/press-material/global-maritime-trade-set-stall-2026-amid-shipping-disruptions-and-trade-uncertainty",
"assets/images/blog-global-shipping-2027.jpg")

# ---------------- CONTACT ----------------
page("contact.html", "Contact Us – Aksun International, Kochi",
 "Contact Aksun International Pvt Ltd, Kaloor, Kochi, Kerala. Request a quote.",
 hero("Request a quote.", "Tell us the product, quantity and destination.", "Contact Us").replace('class="page-hero"', 'class="page-hero contact-hero"') + """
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
