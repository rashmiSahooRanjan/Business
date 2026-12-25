import fs from "fs";
import path from "path";

const outDir = path.resolve(process.cwd(), "public/images");
fs.mkdirSync(outDir, { recursive: true });

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function plate(title, subtitle, body, bg = "#ECE5DB", accent = "#6F4C33") {
  const t = escapeXml(title);
  const s = escapeXml(subtitle.toUpperCase());
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" role="img" aria-label="${t}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FAF7F1"/>
      <stop offset="100%" stop-color="${bg}"/>
    </linearGradient>
    <filter id="sh" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="12" stdDeviation="14" flood-color="#1E1D1B" flood-opacity="0.11"/>
    </filter>
  </defs>
  <rect width="800" height="600" fill="url(#bg)"/>
  <rect x="26" y="26" width="748" height="548" fill="none" stroke="#D8CEBE" stroke-width="1"/>
  <g filter="url(#sh)">${body}</g>
  <line x1="56" y1="484" x2="126" y2="484" stroke="#B38E4F" stroke-width="2.2"/>
  <text x="56" y="516" font-family="Georgia, serif" font-size="25" font-weight="600" fill="#1E1D1B">${t}</text>
  <text x="56" y="542" font-family="'Segoe UI', Arial, sans-serif" font-size="12" letter-spacing="2" fill="${accent}">${s}</text>
</svg>`;
}

const files = {
  "civil-house-exterior.svg": plate(
    "House Exterior Design",
    "Civil Work · Facade Planning and Finishes",
    `
    <rect x="96" y="382" width="608" height="36" rx="3" fill="#CFC7B9" stroke="#ADA392"/>
    <rect x="172" y="132" width="456" height="250" rx="3" fill="#F4EFE7" stroke="#C5BAA8" stroke-width="1.5"/>
    <rect x="156" y="114" width="488" height="22" rx="2" fill="#2E2C2A"/>
    <rect x="198" y="168" width="166" height="82" fill="#DCE4EB" stroke="#3B3835" stroke-width="2.5"/>
    <rect x="408" y="160" width="194" height="222" fill="#E3DACB"/>
    <rect x="424" y="160" width="14" height="222" fill="#7A5033"/>
    <rect x="454" y="160" width="14" height="222" fill="#7A5033"/>
    <rect x="484" y="160" width="14" height="222" fill="#7A5033"/>
    <rect x="514" y="160" width="14" height="222" fill="#7A5033"/>
    <rect x="198" y="274" width="124" height="108" fill="#6F4C33"/>
    <rect x="336" y="274" width="52" height="62" fill="#DDE4E9" stroke="#3B3835" stroke-width="2"/>
    <rect x="546" y="176" width="44" height="14" rx="2" fill="#B38E4F" opacity="0.8"/>`,
    "#EFE8DC"
  ),

  "civil-compound-wall.svg": plate(
    "Boundary and Compound Wall",
    "Civil Work · Masonry, Pillars and Coping",
    `
    <rect x="86" y="382" width="628" height="36" rx="2" fill="#CFC7B9" stroke="#AAA08E"/>
    <rect x="108" y="196" width="584" height="186" fill="#E8E0D4" stroke="#B7AA96" stroke-width="1.5"/>
    <rect x="100" y="182" width="600" height="18" rx="2" fill="#B38E4F" stroke="#85652E"/>
    <rect x="116" y="156" width="52" height="226" rx="2" fill="#C9BEB0" stroke="#968976"/>
    <rect x="374" y="156" width="52" height="226" rx="2" fill="#C9BEB0" stroke="#968976"/>
    <rect x="632" y="156" width="52" height="226" rx="2" fill="#C9BEB0" stroke="#968976"/>
    <rect x="108" y="148" width="68" height="12" rx="2" fill="#2D2B27"/>
    <rect x="366" y="148" width="68" height="12" rx="2" fill="#2D2B27"/>
    <rect x="624" y="148" width="68" height="12" rx="2" fill="#2D2B27"/>
    <rect x="190" y="232" width="160" height="44" rx="2" fill="#B66B4F" opacity="0.85"/>
    <rect x="450" y="232" width="160" height="44" rx="2" fill="#B66B4F" opacity="0.85"/>
    <rect x="190" y="294" width="160" height="44" rx="2" fill="#B66B4F" opacity="0.65"/>
    <rect x="450" y="294" width="160" height="44" rx="2" fill="#B66B4F" opacity="0.65"/>`,
    "#ECE5DA",
    "#8C4B34"
  ),

  "civil-gate-grill.svg": plate(
    "Gate and Grill Work",
    "Civil Work · Main Gates, Railings and Grills",
    `
    <rect x="96" y="382" width="608" height="36" rx="2" fill="#CFC7B9"/>
    <rect x="140" y="128" width="64" height="254" fill="#DDD4C6" stroke="#A69986" stroke-width="1.5"/>
    <rect x="596" y="128" width="64" height="254" fill="#DDD4C6" stroke="#A69986" stroke-width="1.5"/>
    <rect x="132" y="114" width="80" height="18" rx="2" fill="#B38E4F"/>
    <rect x="588" y="114" width="80" height="18" rx="2" fill="#B38E4F"/>
    <rect x="204" y="162" width="392" height="220" rx="2" fill="#2B2927"/>
    <rect x="218" y="176" width="176" height="192" fill="#3B3835" stroke="#B38E4F" stroke-width="1.5"/>
    <rect x="406" y="176" width="176" height="192" fill="#3B3835" stroke="#B38E4F" stroke-width="1.5"/>
    ${[246, 276, 306, 336, 366, 434, 464, 494, 524, 554]
      .map((x) => `<rect x="${x}" y="176" width="8" height="192" fill="#B38E4F" opacity="0.88"/>`)
      .join("")}
    <rect x="380" y="256" width="8" height="34" rx="4" fill="#FAF7F1"/>
    <rect x="412" y="256" width="8" height="34" rx="4" fill="#FAF7F1"/>`,
    "#E7E4DF",
    "#3B3835"
  ),

  "civil-roof.svg": plate(
    "Roof Construction",
    "Civil Work · RCC Slab, Parapet and Extensions",
    `
    <rect x="108" y="346" width="584" height="72" rx="2" fill="#EFEAE1" stroke="#C6BBA8"/>
    <polygon points="90,262 400,118 710,262 710,290 90,290" fill="#7A5033" stroke="#53351F" stroke-width="1.5"/>
    <polygon points="118,262 400,132 682,262" fill="#A16E4B"/>
    <rect x="90" y="286" width="620" height="28" fill="#3B3835"/>
    <rect x="132" y="314" width="536" height="32" fill="#CFC7B9" stroke="#ABA190"/>
    <line x1="184" y1="224" x2="616" y2="224" stroke="#E5CEAF" stroke-width="1.5" opacity="0.5"/>
    <line x1="256" y1="188" x2="544" y2="188" stroke="#E5CEAF" stroke-width="1.5" opacity="0.5"/>
    <rect x="242" y="346" width="90" height="72" fill="#DCE4EB" stroke="#3B3835" stroke-width="2"/>
    <rect x="468" y="346" width="90" height="72" fill="#DCE4EB" stroke="#3B3835" stroke-width="2"/>`,
    "#ECE5DB",
    "#5C3A23"
  ),

  "civil-plastering.svg": plate(
    "Exterior Plastering",
    "Civil Work · Smooth and Textured Cement Coats",
    `
    <rect x="118" y="102" width="564" height="314" rx="4" fill="#EFE9DF" stroke="#C8BCA8" stroke-width="1.5"/>
    <!-- Raw brickwork on left revealing plastered finish on right -->
    <rect x="118" y="102" width="246" height="314" fill="#D5C8B7"/>
    ${[122, 166, 210, 254, 298, 342]
      .map(
        (y, i) => `
      <rect x="${i % 2 === 0 ? 132 : 162}" y="${y}" width="84" height="34" rx="2" fill="#B66B4F" stroke="#8C4B34"/>
      <rect x="${i % 2 === 0 ? 226 : 256}" y="${y}" width="84" height="34" rx="2" fill="#C4785B" stroke="#8C4B34"/>`
      )
      .join("")}
    <path d="M352 102 Q390 210 342 300 T370 416 L682 416 L682 102 Z" fill="#E3DDD2" stroke="#B7AEA0" stroke-width="2"/>
    <!-- Clean trowel graphic -->
    <g transform="translate(476, 218) rotate(-22)">
      <polygon points="0,34 118,0 132,74 12,84" fill="#CFC7B9" stroke="#58534B" stroke-width="2"/>
      <rect x="-54" y="34" width="60" height="18" rx="8" fill="#7A5033"/>
    </g>`,
    "#ECE6DC",
    "#8C4B34"
  ),

  "civil-painting.svg": plate(
    "Exterior Painting",
    "Civil Work · Weather-Protective Wall Finishes",
    `
    <rect x="122" y="104" width="556" height="312" rx="4" fill="#F2EDE4" stroke="#CCC2B2"/>
    <rect x="122" y="104" width="176" height="312" fill="#DFD5C5"/>
    <rect x="298" y="104" width="176" height="312" fill="#8E6044"/>
    <rect x="474" y="104" width="204" height="312" fill="#B38E4F" opacity="0.82"/>
    <!-- Paint roller -->
    <rect x="332" y="198" width="166" height="58" rx="14" fill="#FAF8F4" stroke="#A69B89" stroke-width="2"/>
    <path d="M498 227 L528 227 L528 310 L422 310" fill="none" stroke="#2D2B27" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="380" y="294" width="52" height="106" rx="10" fill="#7A5033" stroke="#4D301C" stroke-width="1.5"/>
    <rect x="312" y="256" width="144" height="160" fill="#FAF8F4" opacity="0.22"/>`,
    "#EFE8DC",
    "#8E6044"
  ),

  "civil-outdoor-flooring.svg": plate(
    "Outdoor Flooring and Tiles",
    "Civil Work · Anti-Skid Tiles, Pavers and Stone",
    `
    <g transform="translate(114, 114)">
      ${Array.from({ length: 4 })
        .map((_, r) =>
          Array.from({ length: 5 })
            .map((__, c) => {
              const colors = ["#DDD4C6", "#C8BDAE", "#E6DFD3", "#BEB2A1"];
              return `<rect x="${c * 114}" y="${r * 74}" width="106" height="66" rx="4" fill="${
                colors[(r + c) % colors.length]
              }" stroke="#A39886" stroke-width="1.4"/>`;
            })
            .join("")
        )
        .join("")}
      <rect x="0" y="0" width="562" height="288" rx="4" fill="none" stroke="#B38E4F" stroke-width="2"/>
    </g>`,
    "#ECE7DE",
    "#6F4C33"
  ),

  "civil-drainage.svg": plate(
    "Drainage and Water Management",
    "Civil Work · Channels, Slopes and Rainwater Flow",
    `
    <rect x="108" y="138" width="584" height="194" rx="4" fill="#E3DDD2" stroke="#BDB2A1"/>
    <polygon points="108,332 692,262 692,352 108,396" fill="#C4C9CD" stroke="#8E969C" stroke-width="1.5"/>
    <rect x="108" y="346" width="584" height="62" rx="4" fill="#9AA3AB" stroke="#6E777E" stroke-width="1.5"/>
    <rect x="136" y="362" width="528" height="30" rx="3" fill="#5D6770"/>
    ${[170, 224, 278, 332, 386, 440, 494, 548, 602]
      .map((x) => `<rect x="${x}" y="356" width="12" height="42" rx="2" fill="#D5DBE0"/>`)
      .join("")}
    <path d="M180 184 Q240 240 310 210 T460 220 T620 205" fill="none" stroke="#5381A6" stroke-width="6" stroke-linecap="round" opacity="0.72"/>
    <path d="M180 232 Q260 278 360 250 T590 255" fill="none" stroke="#6E9ABF" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
    "#E7ECEE",
    "#4B6478"
  ),

  "civil-waterproofing.svg": plate(
    "Waterproofing",
    "Civil Work · Roof, Terrace and Wall Protection",
    `
    <rect x="116" y="290" width="568" height="122" rx="4" fill="#CFC7B9" stroke="#ABA190" stroke-width="1.5"/>
    <rect x="116" y="264" width="568" height="30" rx="3" fill="#3B3835"/>
    <rect x="116" y="252" width="568" height="14" rx="2" fill="#B38E4F"/>
    <!-- Shielded water droplets bouncing off membrane -->
    <g fill="#5B8FB8" opacity="0.82">
      <path d="M226 116 C226 116 196 164 196 186 A30 30 0 0 0 256 186 C256 164 226 116 226 116 Z"/>
      <path d="M400 96 C400 96 364 152 364 178 A36 36 0 0 0 436 178 C436 152 400 96 400 96 Z"/>
      <path d="M574 122 C574 122 546 166 546 188 A28 28 0 0 0 602 188 C602 166 574 122 574 122 Z"/>
    </g>
    <path d="M226 246 L226 222" stroke="#5B8FB8" stroke-width="3" stroke-dasharray="5 5"/>
    <path d="M400 246 L400 218" stroke="#5B8FB8" stroke-width="3" stroke-dasharray="5 5"/>
    <path d="M574 246 L574 224" stroke="#5B8FB8" stroke-width="3" stroke-dasharray="5 5"/>`,
    "#E6ECEF",
    "#3B5E78"
  ),

  "civil-front-elevation.svg": plate(
    "Front Elevation Design",
    "Civil Work · Cladding, Louvers and Lighting",
    `
    <rect x="96" y="384" width="608" height="34" rx="2" fill="#CFC7B9"/>
    <rect x="184" y="108" width="432" height="276" rx="2" fill="#F5F1E9" stroke="#C4B8A5" stroke-width="1.5"/>
    <rect x="164" y="96" width="472" height="18" fill="#2B2927"/>
    <rect x="184" y="218" width="432" height="14" fill="#B38E4F"/>
    <!-- Left accent stone block -->
    <rect x="198" y="124" width="144" height="260" fill="#B8AEA0" opacity="0.55"/>
    <line x1="198" y1="168" x2="342" y2="168" stroke="#8C8171" stroke-width="1.2"/>
    <line x1="198" y1="212" x2="342" y2="212" stroke="#8C8171" stroke-width="1.2"/>
    <line x1="198" y1="256" x2="342" y2="256" stroke="#8C8171" stroke-width="1.2"/>
    <line x1="198" y1="300" x2="342" y2="300" stroke="#8C8171" stroke-width="1.2"/>
    <line x1="198" y1="344" x2="342" y2="344" stroke="#8C8171" stroke-width="1.2"/>
    <!-- Right glazing and warm fascia -->
    <rect x="372" y="130" width="214" height="74" fill="#D5DEE6" stroke="#2D2B27" stroke-width="2.5"/>
    <rect x="372" y="252" width="128" height="132" fill="#6F4C33"/>
    <rect x="520" y="252" width="66" height="80" fill="#D5DEE6" stroke="#2D2B27" stroke-width="2"/>
    <circle cx="512" cy="182" r="7" fill="#FDEBC4"/>
    <circle cx="384" cy="242" r="7" fill="#FDEBC4"/>`,
    "#EFE8DC",
    "#6F4C33"
  ),

  "civil-parking.svg": plate(
    "Parking Area Construction",
    "Civil Work · Driveways, Ramps and Paving",
    `
    <polygon points="104,406 238,242 562,242 696,406" fill="#C9C0B2" stroke="#9B907E" stroke-width="1.5"/>
    <line x1="190" y1="406" x2="290" y2="242" stroke="#FAF8F4" stroke-width="4" stroke-dasharray="14 10"/>
    <line x1="610" y1="406" x2="510" y2="242" stroke="#FAF8F4" stroke-width="4" stroke-dasharray="14 10"/>
    <!-- Covered parking canopy frame -->
    <rect x="196" y="114" width="408" height="22" rx="3" fill="#2D2B27"/>
    <rect x="196" y="136" width="408" height="8" fill="#B38E4F"/>
    <rect x="218" y="144" width="16" height="162" fill="#3B3835"/>
    <rect x="566" y="144" width="16" height="162" fill="#3B3835"/>
    <rect x="272" y="348" width="256" height="14" rx="2" fill="#8C623D" opacity="0.55"/>`,
    "#EAE5DC",
    "#4E4A44"
  ),

  "civil-terrace.svg": plate(
    "Terrace Work",
    "Civil Work · Screed, Tiles, Parapet and Slopes",
    `
    <!-- Rooftop terrace slab perspective -->
    <rect x="114" y="256" width="572" height="158" rx="3" fill="#DFD5C5" stroke="#B3A795" stroke-width="1.5"/>
    <rect x="114" y="176" width="572" height="80" fill="#EFEAE1" stroke="#C5BAA8" stroke-width="1.5"/>
    <rect x="102" y="160" width="596" height="18" rx="2" fill="#3B3835"/>
    <!-- Glass safety railing along parapet -->
    <rect x="140" y="192" width="520" height="58" fill="#B9C8D4" opacity="0.45" stroke="#2D2B27" stroke-width="1.6"/>
    <line x1="270" y1="192" x2="270" y2="250" stroke="#2D2B27" stroke-width="2"/>
    <line x1="400" y1="192" x2="400" y2="250" stroke="#2D2B27" stroke-width="2"/>
    <line x1="530" y1="192" x2="530" y2="250" stroke="#2D2B27" stroke-width="2"/>
    <!-- Anti-skid terrace tile grid -->
    ${[296, 336, 376].map((y) => `<line x1="114" y1="${y}" x2="686" y2="${y}" stroke="#C1B5A3" stroke-width="1.2"/>`).join("")}
    ${[208, 304, 400, 496, 592].map((x) => `<line x1="${x}" y1="256" x2="${x}" y2="414" stroke="#C1B5A3" stroke-width="1.2"/>`).join("")}
    <rect x="114" y="406" width="572" height="8" fill="#B38E4F" opacity="0.7"/>`,
    "#ECE6DC",
    "#6F4C33"
  ),
};

for (const [name, svg] of Object.entries(files)) {
  fs.writeFileSync(path.join(outDir, name), svg, "utf8");
}
console.log(`Generated ${Object.keys(files).length} Civil Work subcategory plates.`);
