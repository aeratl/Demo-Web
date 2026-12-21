/* ------------------------------------------------------------------
   PRODUCT, BRAND + BLOG DATA – edit here to update the website.
   - image:  path to a real photograph (e.g. "assets/products/steel-beams.jpg").
             Leave "" to show the built-in illustration.
   - specs:  [] until verified information is available, e.g.
             specs: [["Grade", "..."], ["Size range", "..."]]
   Product and brand lists come from the company. Descriptions are general
   and make no certification, grade or capacity claims.
------------------------------------------------------------------- */
window.CATEGORIES = [
  { id: "steel",  name: "Structural Steel Supply" },
  { id: "timber", name: "Timber & Wood" },
  { id: "boards", name: "Boards, Paints & Interior" },
  { id: "pipes",  name: "Pipes & Water Systems" },
  { id: "hvac",   name: "HVAC & Electrical" },
  { id: "raw",    name: "Raw Materials" }
];

(function () {
  const P = (cat, art, name, desc, uses) => ({ cat, art, name, desc, uses: uses || "", image: "", specs: [] });
  const steelImages = {
    "Universal Beams & Columns": "assets/products/steel-universal-beams-columns.jpg",
    "Hollow Sections": "assets/products/steel-hollow-sections.jpg",
    "Channels": "assets/products/steel-channels.jpg",
    "Sheet Pile": "assets/products/steel-sheet-pile.jpg",
    "Angles": "assets/products/steel-angles.jpg",
    "Bars – Round, Flat, Bright": "assets/products/steel-bars-round-flat-bright.jpg",
    "Square Deformed Bars & Wire Rod": "assets/products/steel-deformed-bars-wire-rod.jpg",
    "Sheets, Plates & Coils": "assets/products/steel-sheets-plates-coils.jpg",
    "Pipes & Fittings": "assets/products/steel-pipes-fittings.jpg",
    "Gratings": "assets/products/steel-gratings.jpg",
    "Scaffolding Items": "assets/products/steel-scaffolding.jpg",
    "Fasteners": "assets/products/steel-fasteners.jpg",
    "Steel Wires": "assets/products/steel-wires.jpg",
    "Pre-fabricated Buildings": "assets/products/steel-prefabricated-buildings.jpg",
    "Roofing Sheets & Accessories": "assets/products/steel-roofing-sheets.jpg",
    "Wire Mesh": "assets/products/steel-wire-mesh.jpg",
    "Nails": "assets/products/steel-nails.jpg"
  };
  const timberImages = {
    "Mixed Hardwood": "assets/products/timber-mixed-hardwood.jpg",
    "Pine Wood": "assets/products/timber-pine-wood.jpg",
    "Treated Pine Wood": "assets/products/timber-treated-pine-wood.jpg",
    "Plywood": "assets/products/timber-plywood.jpg"
  };
  const boardsImages = {
    "Gypsum Board": "assets/products/boards-gypsum-board.jpg",
    "Cement Board": "assets/products/boards-cement-board.jpg",
    "Paints & Coatings": "assets/products/boards-paints-coatings.jpg",
    "Waterproofing, Adhesives & Grouts": "assets/products/boards-waterproofing-adhesives-grouts.png"
  };
  const pipesImages = {
    "PVC Pipes": "assets/products/pipes-pvc-pipes.jpg",
    "GFS Tanks": "assets/products/pipes-gfs-tanks.jpg"
  };
  const hvacImages = {
    "LG AC Units": "assets/products/hvac-lg-ac-units.jpg",
    "Electrical Systems": "assets/products/hvac-electrical-systems.jpg"
  };
  const rawImages = {
    "Rock Boulders": "assets/products/raw-rock-boulders.jpg",
    "Sand & Aggregates": "assets/products/raw-sand-aggregates.jpg"
  };
  window.PRODUCTS = [
    // Structural Steel Supply
    P("steel","beam","Universal Beams & Columns","Universal beams and columns for structural frames and load-bearing steelwork.","Structural frames, industrial buildings and bridges."),
    P("steel","hollow","Hollow Sections","Hollow steel sections for structural and fabrication use.","Structural frames, trusses and fabrication."),
    P("steel","channel","Channels","Steel channel sections for structural framing and supports.","Framing, platforms and supports."),
    P("steel","sheetpile","Sheet Pile","Interlocking steel sheet piles for earth retention and foundation works.","Retaining walls, excavations and waterfront works."),
    P("steel","angle","Angles","Steel angle sections for frames, bracing and supports.","Frames, bracing, towers and supports."),
    P("steel","bars","Bars – Round, Flat, Bright","Round, flat and bright steel bars for fabrication and machining.","Fabrication, machining and general engineering."),
    P("steel","bars","Square Deformed Bars & Wire Rod","Square deformed reinforcement bars and wire rod for concrete construction and wire drawing.","Reinforcement in concrete and wire products."),
    P("steel","coil","Sheets, Plates & Coils","Steel sheets, plates and coils supplied for fabrication and processing.","Fabrication, plating and processing."),
    P("steel","pipes","Pipes & Fittings","Steel pipes and matching fittings for structural and piping requirements.","Structural, plumbing and general piping."),
    P("steel","grating","Gratings","Steel gratings for walkways, platforms and drainage covers.","Walkways, platforms and drainage."),
    P("steel","props","Scaffolding Items","Scaffolding items and accessories for temporary access and shuttering support.","Temporary access and slab support."),
    P("steel","coupler","Fasteners","Fasteners and fixing hardware for construction and fabrication.","Construction and fabrication."),
    P("steel","wire","Steel Wires","Steel wires for construction, binding and industrial use.","Construction, binding and industry."),
    P("steel","prefab","Pre-fabricated Buildings","Pre-fabricated building systems for quick-to-erect structures.","Warehouses, site offices and camps."),
    P("steel","roofing","Roofing Sheets & Accessories","Roofing sheets with matching accessories for roofs and cladding.","Roofing and wall cladding."),
    P("steel","mesh","Wire Mesh","Wire mesh for reinforcement, fencing and screening.","Reinforcement, fencing and screening."),
    P("steel","nails","Nails","Nails for construction, carpentry and general fixing.","Construction and carpentry."),
    // Timber & Wood
    P("timber","timber","Mixed Hardwood","A combination of hardwood species, selected by availability and the strength required for construction and temporary works.","General construction."),
    P("timber","timber","Pine Wood","Lightweight softwood used in furniture, paneling and general interior construction.","Furniture • Interior."),
    P("timber","decking","Treated Pine Wood","Pressure-treated pine engineered for outdoor durability, suited to the Maldives climate with resistance to moisture and pests.","Garden • Deck."),
    P("timber","plywood","Plywood","Plywood panels for construction, shuttering and interiors.","Shuttering, interiors and furniture."),
    // Boards, Paints & Interior
    P("boards","board","Gypsum Board","Gypsum boards for interior walls and ceilings.","Partitions and false ceilings."),
    P("boards","board","Cement Board","Cement boards for wet areas, cladding and flooring underlay.","Wet areas, cladding and underlay."),
    P("boards","paint","Paints & Coatings","Interior and exterior paints and coatings from established Indian brands.","Interior and exterior finishing."),
    P("boards","waterproof","Waterproofing, Adhesives & Grouts","Waterproofing systems, tile adhesives and grouts.","Waterproofing and tiling."),
    // Pipes & Water Systems
    P("pipes","pipes","PVC Pipes","PVC pipes for water supply, drainage and plumbing.","Water supply, drainage and plumbing."),
    P("pipes","tank","GFS Tanks","Glass-fused-to-steel (GFS) tanks for water storage.","Water storage."),
    // HVAC & Electrical
    P("hvac","ac","LG AC Units","LG air-conditioning units for residential and commercial spaces.","Cooling for homes and offices."),
    P("hvac","electrical","Electrical Systems","Electrical cables, switchgear and accessories from established brands.","Wiring, distribution and MEP."),
    // Raw Materials
    P("raw","aggregate","Rock Boulders","Rock boulders for coastal, civil and landscaping works.","Coastal protection and civil works."),
    P("raw","aggregate","Sand & Aggregates","Sand and aggregates for concrete, roads and foundations.","Concrete, roads and foundations.")
  ].map(p => Object.assign(p, {
    id: p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    image: steelImages[p.name] || timberImages[p.name] || boardsImages[p.name] || pipesImages[p.name] || hvacImages[p.name] || rawImages[p.name] || p.image
  }));
})();

/* BRAND PARTNERS – shown as names only (no logos). */
window.BRANDS = [
  { group: "Pipes & Plumbing", image: "assets/images/brand-pipes-plumbing.jpg", names: ["Astral", "Supreme", "Finolex"] },
  { group: "Electrical & MEP", image: "assets/images/brand-electrical-mep.jpg", names: ["Havells", "Polycab", "Schneider", "LG"] },
  { group: "Paints & Coatings", image: "assets/images/brand-paints-coatings.jpg", names: ["Asian Paints", "Berger", "Dulux"] },
  { group: "Waterproofing & Chemicals", image: "assets/images/brand-waterproofing-chemicals.jpg", names: ["Sika", "Mapei", "Fosroc"], note: "Mapei – adhesives, grouts & waterproofing." },
  { group: "Steel & Roofing", image: "assets/images/brand-steel-roofing.jpg", names: ["JSW Steel", "Tata Tiscon", "SAIL"] },
  { group: "Cement & Construction", image: "assets/images/brand-cement-construction.jpg", names: ["UltraTech", "ACC", "Ambuja", "Ramco"] }
];

/* BLOGS – Set "url" to the live article once published. */
window.BLOGS = [
  { title: "India's Expanding Global Trade Partnerships: New Opportunities for Exporters", art: "ship", image: "assets/images/blog-global-trade-partnerships.jpg", url: "blog-india-global-trade-partnerships.html", date: "2026-12-21", readTime: "4 min read", category: "Global Trade",
    intro: "India's latest trade agreements with Canada, the United States and the European Union create new opportunities for exporters and international businesses.",
    sourceLabel: "Government of India's Press Information Bureau", sourceUrl: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2351489&lang=2&reg=48" },
  { title: "India's Steel Trade with Europe: New Developments in Export Quotas and Metal Scrap", art: "beam", image: "assets/images/blog-india-steel-europe.jpg", url: "blog-india-steel-europe.html", date: "2026-12-21", readTime: "4 min read", category: "Steel Industry",
    intro: "Recent developments in steel export quotas and metal scrap regulations highlight changing opportunities in India's steel trade with Europe.",
    sourceLabel: "Business Standard", sourceUrl: "https://www.business-standard.com/economy/news/india-secures-higher-steel-export-quota-under-eu-fta-opens-talks-on-cbam-126121601375_1.html" },
  { title: "Global Shipping and Supply Chains in 2027: What International Traders Should Prepare For", art: "ship", image: "assets/images/blog-global-shipping-2027.jpg", url: "blog-global-shipping-2027.html", date: "2026-12-21", readTime: "4 min read", category: "Shipping & Logistics",
    intro: "Global shipping disruptions, freight costs and changing maritime routes are shaping the outlook for international traders entering 2027.",
    sourceLabel: "UNCTAD", sourceUrl: "https://unctad.org/press-material/global-maritime-trade-set-stall-2026-amid-shipping-disruptions-and-trade-uncertainty" }
];
