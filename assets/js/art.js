/* Built-in geometric illustrations used until real photographs are added.
   window.artSVG(type) returns an inline SVG string (uses currentColor-free fixed palette). */
(function () {
  const G1 = "#1E6455", G0 = "#102A27", L = "#C9DF8A", W = "#F5F6F3", C = "#14232B";
  const wrap = (inner) =>
    `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="${G0}"/>${inner}</svg>`;
  const pipeEnd = (x, y, r) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${G1}"/><circle cx="${x}" cy="${y}" r="${r * 0.68}" fill="${G0}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${L}" stroke-width="2" opacity=".55"/>`;
  const stackedPipes = () => {
    let s = "";
    const r = 34;
    for (let row = 0; row < 4; row++) {
      const n = 6 - (row % 2);
      for (let i = 0; i < n; i++) s += pipeEnd(52 + i * 2 * r + (row % 2) * r, 52 + row * (r * 1.74), r - 2);
    }
    return s;
  };
  const A = {
    pipes: () => stackedPipes(),
    hollow: () => {
      let s = "";
      for (let row = 0; row < 3; row++) for (let i = 0; i < 4; i++) {
        const x = 58 + i * 78, y = 50 + row * 78;
        s += `<rect x="${x}" y="${y}" width="66" height="66" fill="${G1}"/><rect x="${x + 14}" y="${y + 14}" width="38" height="38" fill="${G0}"/><rect x="${x}" y="${y}" width="66" height="66" fill="none" stroke="${L}" stroke-width="2" opacity=".55"/>`;
      }
      return s;
    },
    coil: () => `${[150, 120, 90, 60].map((r, i) => `<circle cx="200" cy="150" r="${r}" fill="${i % 2 ? G0 : G1}" stroke="${L}" stroke-opacity=".5" stroke-width="2"/>`).join("")}<circle cx="200" cy="150" r="26" fill="${C}" stroke="${L}" stroke-width="2"/>`,
    sheet: () => `<polygon points="60,210 250,170 350,210 160,255" fill="${G1}"/><polygon points="60,210 160,255 160,268 60,223" fill="${C}"/><polygon points="160,255 350,210 350,223 160,268" fill="${G0}" stroke="${L}" stroke-opacity=".4"/><polygon points="60,160 250,120 350,160 160,205" fill="${G1}" opacity=".7"/>`,
    angle: () => `<path d="M90 60h40v150h150v40H90z" fill="${G1}" stroke="${L}" stroke-width="2" stroke-opacity=".55"/><path d="M130 60h20v150h130v20H130z" fill="${G0}" opacity=".4"/>`,
    channel: () => `<path d="M90 70h220v40h-180v80h180v40H90z" fill="${G1}" stroke="${L}" stroke-width="2" stroke-opacity=".55"/>`,
    bars: () => Array.from({ length: 7 }, (_, i) => `<rect x="${55 + i * 44}" y="50" width="26" height="200" rx="13" fill="${G1}" stroke="${L}" stroke-opacity=".5" stroke-width="2"/>` + Array.from({ length: 8 }, (_, k) => `<line x1="${55 + i * 44}" x2="${81 + i * 44}" y1="${70 + k * 24}" y2="${64 + k * 24}" stroke="${L}" stroke-opacity=".45" stroke-width="3"/>`).join("")).join(""),
    hose: () => `<path d="M40 220 C120 60, 200 260, 270 120 S360 80, 370 70" fill="none" stroke="${G1}" stroke-width="34" stroke-linecap="round"/><path d="M40 220 C120 60, 200 260, 270 120 S360 80, 370 70" fill="none" stroke="${L}" stroke-width="34" stroke-linecap="round" stroke-dasharray="3 14" opacity=".5"/>`,
    tank: () => `<rect x="120" y="60" width="160" height="190" rx="22" fill="${G1}" stroke="${L}" stroke-opacity=".55" stroke-width="2"/><ellipse cx="200" cy="64" rx="80" ry="16" fill="${G0}" stroke="${L}" stroke-opacity=".55" stroke-width="2"/><circle cx="200" cy="64" r="10" fill="${L}" opacity=".7"/>`,
    plywood: () => [0, 1, 2, 3, 4].map(i => `<rect x="${70 + i * 6}" y="${170 - i * 24}" width="230" height="22" fill="${i % 2 ? G1 : W}" opacity="${i % 2 ? 1 : .85}" transform="skewX(-12)"/>`).join(""),
    aggregate: () => Array.from({ length: 22 }, (_, i) => { const x = 60 + (i * 53) % 280, y = 120 + (i * 37) % 120, r = 14 + (i * 7) % 18; return `<polygon points="${x},${y - r} ${x + r},${y - r / 3} ${x + r * .6},${y + r} ${x - r * .7},${y + r * .8} ${x - r},${y - r / 4}" fill="${i % 3 ? G1 : C}" stroke="${L}" stroke-opacity=".4"/>`; }).join(""),
    props: () => `<rect x="188" y="40" width="24" height="220" fill="${G1}" stroke="${L}" stroke-opacity=".5"/><rect x="150" y="30" width="100" height="12" fill="${L}"/><rect x="150" y="258" width="100" height="12" fill="${L}"/><circle cx="200" cy="150" r="22" fill="${G0}" stroke="${L}" stroke-width="3"/>`,
    coupler: () => `<rect x="60" y="120" width="280" height="30" rx="15" fill="${G1}"/><rect x="185" y="40" width="30" height="190" rx="15" fill="${G1}" stroke="${L}" stroke-opacity=".5"/><circle cx="200" cy="135" r="38" fill="${G0}" stroke="${L}" stroke-width="4"/><circle cx="200" cy="135" r="10" fill="${L}"/>`,
    block: () => `<rect x="70" y="90" width="260" height="130" fill="${G1}" stroke="${L}" stroke-width="2" stroke-opacity=".55"/><rect x="95" y="115" width="60" height="80" fill="${G0}"/><rect x="170" y="115" width="60" height="80" fill="${G0}"/><rect x="245" y="115" width="60" height="80" fill="${G0}"/>`,
    sanitary: () => `<path d="M110 120h180c0 70-40 110-90 110s-90-40-90-110z" fill="${G1}" stroke="${L}" stroke-opacity=".55" stroke-width="2"/><rect x="150" y="60" width="100" height="50" rx="8" fill="${G0}" stroke="${L}" stroke-opacity=".55"/>`,
    tiles: () => Array.from({ length: 12 }, (_, i) => `<rect x="${60 + (i % 4) * 70}" y="${60 + Math.floor(i / 4) * 70}" width="64" height="64" fill="${(i + Math.floor(i / 4)) % 2 ? G1 : G0}" stroke="${L}" stroke-opacity=".45"/>`).join(""),
    cement: () => `<rect x="130" y="70" width="140" height="170" rx="6" fill="${G1}" stroke="${L}" stroke-opacity=".55" stroke-width="2"/><rect x="150" y="110" width="100" height="50" fill="${G0}"/><rect x="150" y="175" width="60" height="8" fill="${L}"/>`,
    rods: () => Array.from({ length: 5 }, (_, i) => `<rect x="50" y="${70 + i * 38}" width="300" height="22" rx="11" fill="${G1}" stroke="${L}" stroke-opacity=".5"/>`).join(""),
    washer: () => `<circle cx="200" cy="150" r="90" fill="${G1}" stroke="${L}" stroke-width="3" stroke-opacity=".6"/><circle cx="200" cy="150" r="36" fill="${G0}"/>`,
    gate: () => `<rect x="70" y="50" width="260" height="200" fill="none" stroke="${L}" stroke-width="4" opacity=".7"/>` + Array.from({ length: 9 }, (_, i) => `<line x1="${95 + i * 26}" x2="${95 + i * 26}" y1="54" y2="246" stroke="${G1}" stroke-width="8"/>`).join("") + `<line x1="70" x2="330" y1="150" y2="150" stroke="${G1}" stroke-width="8"/>`,
    grill: () => Array.from({ length: 4 }, (_, i) => Array.from({ length: 4 }, (_, k) => `<circle cx="${100 + i * 66}" cy="${80 + k * 54}" r="26" fill="none" stroke="${i % 2 === k % 2 ? G1 : L}" stroke-width="6" opacity=".9"/>`).join("")).join(""),
    bag: () => `<path d="M120 80h160l16 170H104z" fill="${G1}" stroke="${L}" stroke-opacity=".55" stroke-width="2"/><rect x="120" y="70" width="160" height="16" fill="${G0}"/><rect x="146" y="130" width="108" height="50" fill="${G0}" opacity=".7"/>`,
    grain: () => Array.from({ length: 40 }, (_, i) => `<ellipse cx="${70 + (i * 47) % 270}" cy="${90 + (i * 31) % 150}" rx="14" ry="5" transform="rotate(${(i * 37) % 180} ${70 + (i * 47) % 270} ${90 + (i * 31) % 150})" fill="${i % 2 ? W : L}" opacity=".85"/>`).join(""),
    veg: () => `<circle cx="150" cy="170" r="55" fill="${G1}"/><circle cx="240" cy="150" r="42" fill="${L}"/><path d="M150 115c0-30 20-40 30-45" stroke="${L}" stroke-width="6" fill="none"/><path d="M240 108c0-18 10-28 22-34" stroke="${G1}" stroke-width="6" fill="none"/>`,
    spice: () => `<circle cx="200" cy="180" r="70" fill="${G1}" stroke="${L}" stroke-opacity=".5" stroke-width="2"/>` + Array.from({ length: 10 }, (_, i) => `<circle cx="${170 + (i * 13) % 60}" cy="${160 + (i * 17) % 40}" r="5" fill="${L}"/>`).join(""),
    egg: () => `<ellipse cx="150" cy="160" rx="42" ry="56" fill="${W}"/><ellipse cx="240" cy="170" rx="42" ry="56" fill="${L}"/>`,
    mango: () => `<path d="M120 160c0-60 60-90 110-70 50 20 60 90 10 120-60 36-120-10-120-50z" fill="${L}"/><path d="M180 90c10-20 30-30 50-30" stroke="${G1}" stroke-width="8" fill="none"/>`,
    beam: () => `<rect x="110" y="60" width="180" height="34" fill="${G1}" stroke="${L}" stroke-opacity=".55" stroke-width="2"/><rect x="184" y="94" width="32" height="112" fill="${G1}" stroke="${L}" stroke-opacity=".55" stroke-width="2"/><rect x="110" y="206" width="180" height="34" fill="${G1}" stroke="${L}" stroke-opacity=".55" stroke-width="2"/>`,
    sheetpile: () => Array.from({ length: 6 }, (_, i) => `<path d="M${60 + i * 52} 60l26 20v160l26 20" fill="none" stroke="${i % 2 ? L : G1}" stroke-width="14" opacity=".9"/>`).join(""),
    grating: () => Array.from({ length: 9 }, (_, i) => `<rect x="${60 + i * 32}" y="70" width="10" height="160" fill="${G1}"/>`).join("") + Array.from({ length: 5 }, (_, i) => `<rect x="60" y="${80 + i * 36}" width="266" height="6" fill="${L}" opacity=".7"/>`).join(""),
    wire: () => [0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="200" cy="150" rx="${130 - i * 14}" ry="${70 - i * 6}" fill="none" stroke="${i % 2 ? L : G1}" stroke-width="5"/>`).join(""),
    prefab: () => `<polygon points="70,120 200,60 330,120" fill="${G1}" stroke="${L}" stroke-opacity=".55" stroke-width="2"/><rect x="90" y="120" width="220" height="110" fill="${G0}" stroke="${L}" stroke-opacity=".55" stroke-width="2"/><rect x="175" y="165" width="50" height="65" fill="${G1}"/><rect x="110" y="145" width="40" height="30" fill="${L}" opacity=".7"/><rect x="250" y="145" width="40" height="30" fill="${L}" opacity=".7"/>`,
    roofing: () => Array.from({ length: 9 }, (_, i) => `<path d="M${50 + i * 34} 210q17-60 34 0" fill="none" stroke="${i % 2 ? L : G1}" stroke-width="12"/><path d="M${50 + i * 34} 150q17-60 34 0" fill="none" stroke="${i % 2 ? L : G1}" stroke-width="12"/>`).join(""),
    mesh: () => Array.from({ length: 9 }, (_, i) => `<line x1="${60 + i * 35}" x2="${60 + i * 35}" y1="60" y2="240" stroke="${G1}" stroke-width="5"/><line x1="60" x2="340" y1="${60 + i * 22}" y2="${60 + i * 22}" stroke="${L}" stroke-width="3" opacity=".8"/>`).join(""),
    nails: () => Array.from({ length: 8 }, (_, i) => `<rect x="${70 + i * 36}" y="${70 + (i % 3) * 14}" width="5" height="150" fill="${G1}"/><rect x="${63 + i * 36}" y="${64 + (i % 3) * 14}" width="19" height="7" fill="${L}"/>`).join(""),
    timber: () => [0, 1, 2, 3, 4].map(i => `<rect x="60" y="${60 + i * 38}" width="280" height="30" fill="${i % 2 ? G1 : G0}" stroke="${L}" stroke-opacity=".45"/><line x1="90" x2="140" y1="${75 + i * 38}" y2="${75 + i * 38}" stroke="${L}" stroke-opacity=".5"/>`).join(""),
    decking: () => Array.from({ length: 8 }, (_, i) => `<rect x="${50 + i * 38}" y="70" width="32" height="170" fill="${i % 2 ? G1 : G0}" stroke="${L}" stroke-opacity=".45"/>`).join("") + `<rect x="40" y="110" width="320" height="14" fill="${L}" opacity=".6"/><rect x="40" y="190" width="320" height="14" fill="${L}" opacity=".6"/>`,
    board: () => `<rect x="80" y="70" width="240" height="160" fill="${W}" opacity=".9"/><rect x="80" y="70" width="240" height="160" fill="none" stroke="${L}" stroke-width="3"/><rect x="95" y="85" width="210" height="130" fill="none" stroke="${G1}" stroke-width="2" stroke-dasharray="6 6"/>`,
    paint: () => `<rect x="120" y="100" width="160" height="140" rx="10" fill="${G1}" stroke="${L}" stroke-opacity=".55" stroke-width="2"/><ellipse cx="200" cy="100" rx="80" ry="16" fill="${G0}" stroke="${L}" stroke-opacity=".55" stroke-width="2"/><rect x="150" y="150" width="100" height="40" fill="${L}" opacity=".85"/><path d="M200 84c0-30 30-30 30-50" stroke="${L}" stroke-width="5" fill="none"/>`,
    waterproof: () => `<path d="M200 50c40 60 70 90 70 130a70 70 0 0 1-140 0c0-40 30-70 70-130z" fill="${G1}" stroke="${L}" stroke-width="3" stroke-opacity=".6"/><path d="M165 190a38 38 0 0 0 30 30" stroke="${L}" stroke-width="6" fill="none" opacity=".8"/>`,
    ac: () => `<rect x="60" y="90" width="280" height="90" rx="14" fill="${G1}" stroke="${L}" stroke-width="2" stroke-opacity=".55"/><rect x="80" y="150" width="240" height="10" rx="5" fill="${G0}"/>` + Array.from({ length: 4 }, (_, i) => `<path d="M${120 + i * 50} 200q10 20 0 40" stroke="${L}" stroke-width="4" fill="none" opacity=".7"/>`).join(""),
    electrical: () => `<path d="M230 40L130 160h60l-20 100 110-130h-60z" fill="${L}" stroke="${G1}" stroke-width="3"/>`,
    ship: () => `<path d="M40 190h320l-30 50H80z" fill="${G1}"/>` + [0, 1, 2, 3, 4].map(i => `<rect x="${70 + i * 56}" y="140" width="48" height="46" fill="${i % 2 ? L : W}" opacity=".9"/>`).join("") + `<rect x="260" y="100" width="60" height="40" fill="${G0}" stroke="${L}" stroke-opacity=".6"/>`,
    resin: () => Array.from({ length: 60 }, (_, i) => `<circle cx="${70 + (i * 43) % 270}" cy="${80 + (i * 29) % 160}" r="${5 + (i % 3) * 2}" fill="${W}" opacity=".85"/>`).join("")
  };
  window.artSVG = (type) => wrap((A[type] || A.pipes)());
})();
