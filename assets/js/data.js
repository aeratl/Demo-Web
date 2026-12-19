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
  ].map(p => Object.assign(p, { id: p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") }));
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

/* BLOGS – topics only for now. Set "url" to the live article and add
   "date": "YYYY-MM-DD" once published; until then the card shows "Coming soon". */
window.BLOGS = [
  { title: "Choosing Structural Steel Sections for Construction", art: "beam", url: "", date: "",
    intro: "How beams, columns, channels, angles and hollow sections differ, and what to ask a supplier before ordering." },
  { title: "Treated Pine for Outdoor Decking in Humid Climates", art: "decking", url: "", date: "",
    intro: "Why pressure-treated pine is used for garden decks and what to consider for moisture and pests." },
  { title: "From Kochi to Your Port: How an Export Order Moves", art: "ship", url: "", date: "",
    intro: "The four steps behind every order: source, quality check and pack, ship, and deliver." }
];
