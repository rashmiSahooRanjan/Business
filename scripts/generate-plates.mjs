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

function wrap(title, subtitle, body, bg = "#EFE9DF", accent = "#7A5033") {
  const safeTitle = escapeXml(title);
  const safeSubtitle = escapeXml(subtitle.toUpperCase());
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" role="img" aria-label="${safeTitle}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FAF7F1"/>
      <stop offset="100%" stop-color="${bg}"/>
    </linearGradient>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#1E1D1B" flood-opacity="0.11"/>
    </filter>
  </defs>
  <rect width="800" height="600" fill="url(#bg)"/>
  <rect x="28" y="28" width="744" height="544" fill="none" stroke="#D8CEBE" stroke-width="1"/>
  <g>${body}</g>
  <text x="58" y="518" font-family="Georgia, serif" font-size="27" font-weight="600" fill="#1E1D1B">${safeTitle}</text>
  <text x="58" y="544" font-family="'Segoe UI', Arial, sans-serif" font-size="13" letter-spacing="2.2" fill="${accent}">${safeSubtitle}</text>
  <line x1="58" y1="486" x2="132" y2="486" stroke="#B38E4F" stroke-width="2"/>
</svg>`;
}

const plates = {
  "cat-paints-colours.svg": wrap(
    "Colours & Paints",
    "Architectural Swatch Library",
    `
    <g filter="url(#shadow)" transform="translate(215, 78)">
      <rect x="0" y="70" width="96" height="285" rx="6" transform="rotate(-18 48 340)" fill="#F7F3EC" stroke="#E0D6C6"/>
      <rect x="44" y="52" width="96" height="295" rx="6" transform="rotate(-8 92 340)" fill="#DDD1BE"/>
      <rect x="98" y="42" width="98" height="305" rx="6" transform="rotate(2 147 340)" fill="#BFA88B"/>
      <rect x="155" y="48" width="98" height="300" rx="6" transform="rotate(12 204 340)" fill="#8E6044"/>
      <rect x="212" y="66" width="96" height="286" rx="6" transform="rotate(22 260 340)" fill="#3B3732"/>
      <rect x="255" y="96" width="90" height="255" rx="6" transform="rotate(30 300 340)" fill="#A1362A" opacity="0.92"/>
      <circle cx="176" cy="342" r="9" fill="#B38E4F"/>
      <circle cx="176" cy="342" r="4" fill="#FAF7F1"/>
    </g>
    <g opacity="0.55">
      <rect x="570" y="90" width="142" height="190" rx="4" fill="#EAE2D6" stroke="#CFC4B2"/>
      <rect x="588" y="108" width="106" height="58" fill="#FAF8F4"/>
      <rect x="588" y="176" width="106" height="42" fill="#D4C7B4"/>
      <rect x="588" y="228" width="106" height="34" fill="#7C5336"/>
    </g>`,
    "#ECE5D8",
    "#8E6044"
  ),

  "cat-plywood.svg": wrap(
    "Plywood & Blockboards",
    "Layered Structural Sheet Stock",
    `
    <g filter="url(#shadow)">
      ${[0, 1, 2, 3, 4, 5, 6]
        .map((i) => {
          const y = 135 + i * 32;
          const x = 140 + (i % 2) * 8;
          return `
          <polygon points="${x},${y} ${x + 410},${y - 36} ${x + 510},${y + 10} ${x + 100},${y + 46}" fill="${i % 2 === 0 ? "#B88E65" : "#C8A078"}" stroke="#8C623D" stroke-width="1"/>
          <polygon points="${x},${y} ${x + 100},${y + 46} ${x + 100},${y + 62} ${x},${y + 16}" fill="#E3C9A8" stroke="#8C623D" stroke-width="0.8"/>
          <polygon points="${x + 100},${y + 46} ${x + 510},${y + 10} ${x + 510},${y + 26} ${x + 100},${y + 62}" fill="#D5B28B" stroke="#7A5233" stroke-width="0.8"/>
          <line x1="${x + 100}" y1="${y + 52}" x2="${x + 510}" y2="${y + 16}" stroke="#8A5E3B" stroke-width="1.3"/>
          <line x1="${x + 100}" y1="${y + 57}" x2="${x + 510}" y2="${y + 21}" stroke="#6E472A" stroke-width="1.1"/>`;
        })
        .join("")}
    </g>`,
    "#EFE6D8",
    "#6E472A"
  ),

  "cat-laminates.svg": wrap(
    "Decorative Laminates",
    "Wood-Grain · Matte · Textured HPL",
    `
    <g filter="url(#shadow)">
      <rect x="120" y="96" width="128" height="310" rx="5" fill="#F2ECE3" stroke="#D3C8B7"/>
      <rect x="266" y="76" width="128" height="330" rx="5" fill="#C9A882" stroke="#A6825D"/>
      <path d="M278 96 Q310 180 284 260 T305 390" fill="none" stroke="#9D764E" stroke-width="2" opacity="0.45"/>
      <path d="M320 90 Q355 200 326 300 T345 395" fill="none" stroke="#8F6943" stroke-width="1.6" opacity="0.4"/>
      <rect x="412" y="106" width="128" height="300" rx="5" fill="#6F4C33" stroke="#533723"/>
      <path d="M428 118 Q460 210 434 300 T455 394" fill="none" stroke="#472E1C" stroke-width="2.2" opacity="0.5"/>
      <path d="M478 115 Q512 225 486 310 T508 394" fill="none" stroke="#8D6648" stroke-width="1.5" opacity="0.35"/>
      <rect x="558" y="128" width="122" height="278" rx="5" fill="#2B2927"/>
      <rect x="572" y="142" width="94" height="250" fill="none" stroke="#B38E4F" stroke-width="0.9" opacity="0.5"/>
      <rect x="120" y="422" width="560" height="20" rx="2" fill="#D8CEBE"/>
    </g>`,
    "#ECE6DC",
    "#6F4C33"
  ),

  "cat-deco-materials.svg": wrap(
    "Decorative Materials",
    "Fluted Wall Panels · Louvers · Trims",
    `
    <g filter="url(#shadow)">
      <rect x="115" y="84" width="570" height="350" rx="4" fill="#FAF8F4" stroke="#D3C8B7"/>
      <rect x="115" y="84" width="370" height="350" fill="#6A452B"/>
      ${Array.from({ length: 16 })
        .map(
          (_, i) =>
            `<rect x="${126 + i * 22}" y="84" width="14" height="350" fill="${i % 2 === 0 ? "#8A5F3E" : "#7E5536"}"/>
             <rect x="${137 + i * 22}" y="84" width="3" height="350" fill="#4D301C" opacity="0.5"/>`
        )
        .join("")}
      <rect x="485" y="84" width="12" height="350" fill="#262422"/>
      <rect x="497" y="84" width="188" height="350" fill="#E6DED2"/>
      <line x1="518" y1="84" x2="518" y2="434" stroke="#CBBFA9" stroke-width="1"/>
      <line x1="497" y1="220" x2="685" y2="220" stroke="#CBBFA9" stroke-width="1"/>
      <line x1="497" y1="320" x2="685" y2="320" stroke="#CBBFA9" stroke-width="1"/>
      <rect x="526" y="130" width="132" height="62" rx="2" fill="#B38E4F" opacity="0.22"/>
      <rect x="485" y="424" width="200" height="10" fill="#B38E4F" opacity="0.65"/>
    </g>`,
    "#EFE8DC",
    "#7A5033"
  ),

  "cat-melamine-polish.svg": wrap(
    "Melamine Polish",
    "Satin & Gloss Protective Timber Finishes",
    `
    <g filter="url(#shadow)">
      <rect x="118" y="92" width="564" height="340" rx="8" fill="#5D3921"/>
      <path d="M118 148 Q300 120 480 156 T682 132 L682 178 Q460 158 290 198 T118 184 Z" fill="#73482B" opacity="0.7"/>
      <path d="M118 242 Q280 218 460 250 T682 225 L682 276 Q510 264 310 296 T118 282 Z" fill="#4A2C18" opacity="0.6"/>
      <path d="M118 338 Q330 308 520 348 T682 326 L682 380 Q460 358 270 392 T118 378 Z" fill="#7C5032" opacity="0.55"/>
      <!-- Satin reflection sweep -->
      <polygon points="118,92 380,92 245,432 118,432" fill="#FFFFFF" opacity="0.09"/>
      <polygon points="415,92 485,92 350,432 280,432" fill="#FFFFFF" opacity="0.07"/>
      <!-- Swatch strip comparing Matte / Satin / Gloss -->
      <rect x="155" y="135" width="145" height="254" rx="4" fill="#8C603E" opacity="0.72" stroke="#CBA96D" stroke-width="0.8"/>
      <rect x="328" y="135" width="145" height="254" rx="4" fill="#6D4427" opacity="0.85" stroke="#CBA96D" stroke-width="0.8"/>
      <rect x="501" y="135" width="145" height="254" rx="4" fill="#4E2D17" stroke="#CBA96D" stroke-width="0.8"/>
      <polygon points="501,135 595,135 540,389 501,389" fill="#FFFFFF" opacity="0.14"/>
      <text x="227" y="370" text-anchor="middle" font-family="'Segoe UI', Arial" font-size="11" letter-spacing="2" fill="#FAF7F1">MATTE</text>
      <text x="400" y="370" text-anchor="middle" font-family="'Segoe UI', Arial" font-size="11" letter-spacing="2" fill="#FAF7F1">SATIN</text>
      <text x="573" y="370" text-anchor="middle" font-family="'Segoe UI', Arial" font-size="11" letter-spacing="2" fill="#FAF7F1">GLOSS</text>
    </g>`,
    "#EDE4D6",
    "#5D3921"
  ),

  "cat-wpc-doors.svg": wrap(
    "WPC Doors & Windows",
    "Moisture & Termite-Resistant Profiles",
    `
    <g filter="url(#shadow)">
      <!-- Main Door Elevation -->
      <rect x="156" y="74" width="232" height="368" rx="4" fill="#433830"/>
      <rect x="174" y="92" width="196" height="350" fill="#8E6545"/>
      ${Array.from({ length: 7 })
        .map((_, i) => `<rect x="${192 + i * 24}" y="112" width="14" height="310" fill="#775237" opacity="0.72"/>`)
        .join("")}
      <rect x="342" y="256" width="8" height="44" rx="4" fill="#CBA96D"/>
      <!-- Companion Window Frame -->
      <rect x="444" y="128" width="212" height="232" rx="4" fill="#2E2C2A"/>
      <rect x="462" y="146" width="84" height="196" fill="#DCE5EC" opacity="0.75"/>
      <rect x="554" y="146" width="84" height="196" fill="#CED9E2" opacity="0.68"/>
      <line x1="462" y1="244" x2="638" y2="244" stroke="#2E2C2A" stroke-width="5"/>
      <polygon points="462,146 510,146 462,216" fill="#FFFFFF" opacity="0.35"/>
      <polygon points="554,146 602,146 554,216" fill="#FFFFFF" opacity="0.28"/>
      <rect x="424" y="360" width="252" height="14" rx="2" fill="#D5CBB9"/>
    </g>`,
    "#ECE7DE",
    "#6B4930"
  ),

  "cat-aluminium-works.svg": wrap(
    "Aluminium Works",
    "Sliding Windows · Glass Partitions",
    `
    <g filter="url(#shadow)">
      <rect x="112" y="88" width="576" height="340" rx="4" fill="#232220"/>
      <rect x="128" y="104" width="176" height="308" fill="#E3E8EC"/>
      <rect x="312" y="104" width="176" height="308" fill="#D4DCE2"/>
      <rect x="496" y="104" width="176" height="308" fill="#E7ECEF"/>
      <!-- Architectural glazing reflections -->
      <polygon points="128,104 225,104 128,280" fill="#FFFFFF" opacity="0.45"/>
      <polygon points="312,104 430,104 312,320" fill="#FFFFFF" opacity="0.32"/>
      <polygon points="496,104 590,104 496,260" fill="#FFFFFF" opacity="0.4"/>
      <!-- Minimal handles -->
      <rect x="292" y="246" width="5" height="34" rx="2" fill="#B38E4F"/>
      <rect x="476" y="246" width="5" height="34" rx="2" fill="#B38E4F"/>
      <!-- Floor track -->
      <rect x="102" y="424" width="596" height="12" rx="2" fill="#3C3935"/>
      <line x1="112" y1="430" x2="688" y2="430" stroke="#9A948A" stroke-width="1"/>
    </g>`,
    "#E7E6E2",
    "#3B3835"
  ),

  "cat-electrical.svg": wrap(
    "Electrical Products",
    "Modular Switches · LED Lighting · Safety",
    `
    <g filter="url(#shadow)">
      <!-- Modular Switch Plate -->
      <rect x="148" y="148" width="276" height="202" rx="14" fill="#FAF8F4" stroke="#D1C7B6" stroke-width="2"/>
      <rect x="166" y="166" width="240" height="166" rx="8" fill="#F0EBE1"/>
      <rect x="184" y="186" width="50" height="58" rx="4" fill="#FFFFFF" stroke="#D2C8B7"/>
      <rect x="242" y="186" width="50" height="58" rx="4" fill="#FFFFFF" stroke="#D2C8B7"/>
      <rect x="300" y="186" width="88" height="58" rx="4" fill="#FFFFFF" stroke="#D2C8B7"/>
      <circle cx="328" cy="209" r="5" fill="#47433D"/>
      <circle cx="360" cy="209" r="5" fill="#47433D"/>
      <rect x="341" y="220" width="6" height="12" rx="2" fill="#47433D"/>
      <rect x="184" y="256" width="50" height="58" rx="4" fill="#FFFFFF" stroke="#D2C8B7"/>
      <circle cx="209" cy="272" r="3" fill="#B38E4F"/>
      <rect x="242" y="256" width="146" height="58" rx="4" fill="#FFFFFF" stroke="#D2C8B7"/>
      <circle cx="315" cy="285" r="16" fill="#EFE8DC" stroke="#C8BCAA"/>
      <line x1="315" y1="272" x2="315" y2="285" stroke="#7A5033" stroke-width="2.5"/>
      <!-- Recessed Architectural LED Downlights -->
      <circle cx="566" cy="184" r="76" fill="#2A2825"/>
      <circle cx="566" cy="184" r="58" fill="#FFF7E6"/>
      <circle cx="566" cy="184" r="54" fill="#FDEBC4" opacity="0.7"/>
      <circle cx="566" cy="346" r="52" fill="#E8E1D4" stroke="#C8BCAA" stroke-width="2"/>
      <circle cx="566" cy="346" r="38" fill="#FFF9ED"/>
    </g>`,
    "#EAE5DC",
    "#58534B"
  ),

  "cat-plumbing.svg": wrap(
    "PVC & Plumbing Materials",
    "CPVC · UPVC Pipes · Fittings & Valves",
    `
    <g filter="url(#shadow)">
      <!-- Clean isometric pipe composition -->
      <rect x="128" y="150" width="320" height="46" rx="6" fill="#F4F1EB" stroke="#C8BFB1" stroke-width="1.5"/>
      <rect x="128" y="150" width="320" height="12" fill="#FFFFFF" opacity="0.7"/>
      <rect x="424" y="138" width="68" height="70" rx="8" fill="#DFD9CE" stroke="#B7AEA0" stroke-width="1.5"/>
      <rect x="436" y="198" width="44" height="145" rx="4" fill="#F4F1EB" stroke="#C8BFB1" stroke-width="1.5"/>
      <!-- Lower drainage pipe -->
      <rect x="180" y="330" width="480" height="58" rx="6" fill="#DCE1E5" stroke="#A6B0B8" stroke-width="1.5"/>
      <rect x="180" y="330" width="480" height="14" fill="#FFFFFF" opacity="0.6"/>
      <rect x="255" y="316" width="34" height="86" rx="5" fill="#C9D0D6" stroke="#9EA9B2" stroke-width="1.5"/>
      <!-- Brass Valve Accent -->
      <rect x="526" y="192" width="128" height="40" rx="5" fill="#E8E3DA" stroke="#B7AEA0" stroke-width="1.5"/>
      <rect x="568" y="176" width="44" height="72" rx="6" fill="#B38E4F" stroke="#85652E" stroke-width="1.5"/>
      <rect x="546" y="158" width="88" height="12" rx="4" fill="#A12A20"/>
      <circle cx="590" cy="212" r="9" fill="#FAF8F4" opacity="0.6"/>
    </g>`,
    "#E7EAEB",
    "#58534B"
  ),

  "cat-cctv.svg": wrap(
    "CCTV Cameras & Setup",
    "Dome & Bullet Surveillance Systems",
    `
    <g filter="url(#shadow)">
      <!-- Soffit bar -->
      <rect x="92" y="76" width="616" height="46" rx="3" fill="#2A2825"/>
      <line x1="92" y1="122" x2="708" y2="122" stroke="#B38E4F" stroke-width="2" opacity="0.7"/>
      <!-- Left Dome Camera -->
      <rect x="192" y="122" width="142" height="32" rx="8" fill="#FAF8F4" stroke="#D1C7B6"/>
      <path d="M202 154 A61 61 0 0 0 324 154 Z" fill="#E7E2D8" stroke="#C5BBB0"/>
      <circle cx="263" cy="176" r="24" fill="#1E1D1B"/>
      <circle cx="263" cy="176" r="14" fill="#2C3848"/>
      <circle cx="258" cy="171" r="4" fill="#8FB4DB" opacity="0.75"/>
      <!-- Right Bullet Camera -->
      <rect x="492" y="122" width="22" height="96" fill="#46423D"/>
      <rect x="456" y="218" width="150" height="68" rx="12" transform="rotate(14 530 250)" fill="#FAF8F4" stroke="#C9BFAF" stroke-width="1.5"/>
      <ellipse cx="603" cy="272" rx="18" ry="30" transform="rotate(14 603 272)" fill="#1E1D1B"/>
      <ellipse cx="603" cy="272" rx="11" ry="18" transform="rotate(14 603 272)" fill="#2F3B4C"/>
      <circle cx="601" cy="265" r="3" fill="#9BC0E8" opacity="0.8"/>
      <!-- Subtle coverage arcs -->
      <path d="M263 220 Q263 360 175 408" fill="none" stroke="#B38E4F" stroke-width="1.5" stroke-dasharray="6 6" opacity="0.55"/>
      <path d="M263 220 Q263 360 355 408" fill="none" stroke="#B38E4F" stroke-width="1.5" stroke-dasharray="6 6" opacity="0.55"/>
    </g>`,
    "#E7E4DF",
    "#3E3A35"
  ),

  "cat-civil-work.svg": wrap(
    "Civil Work",
    "Exterior Construction · Renovation · Finishing",
    `
    <g filter="url(#shadow)">
      <!-- Ground / Parking paving apron -->
      <rect x="98" y="388" width="604" height="44" rx="3" fill="#CFC7B9" stroke="#ABA190" stroke-width="1.5"/>
      <line x1="168" y1="388" x2="148" y2="432" stroke="#B3A997" stroke-width="1.2"/>
      <line x1="252" y1="388" x2="242" y2="432" stroke="#B3A997" stroke-width="1.2"/>
      <line x1="336" y1="388" x2="332" y2="432" stroke="#B3A997" stroke-width="1.2"/>
      <line x1="548" y1="388" x2="554" y2="432" stroke="#B3A997" stroke-width="1.2"/>
      <line x1="630" y1="388" x2="646" y2="432" stroke="#B3A997" stroke-width="1.2"/>

      <!-- Residential house front elevation -->
      <rect x="206" y="138" width="388" height="250" rx="2" fill="#F2EDE4" stroke="#C5BAA8" stroke-width="1.5"/>
      <!-- Terrace parapet and roof slab -->
      <rect x="192" y="114" width="416" height="26" rx="2" fill="#3B3835"/>
      <rect x="206" y="100" width="388" height="14" fill="#DDD4C6" stroke="#B8AC99" stroke-width="1.2"/>
      <!-- First floor balcony slab and warm wood soffit -->
      <rect x="234" y="218" width="212" height="14" fill="#7A5033"/>
      <rect x="234" y="156" width="166" height="62" fill="#E3E8EC" stroke="#3B3835" stroke-width="2"/>
      <!-- Glass railing on terrace/balcony -->
      <rect x="234" y="198" width="212" height="20" fill="#B7C4CE" opacity="0.45" stroke="#2D2B27" stroke-width="1.2"/>
      <!-- Vertical exterior louver accent (front elevation) -->
      <rect x="478" y="142" width="84" height="246" fill="#C9BFA9" opacity="0.45"/>
      <rect x="488" y="148" width="10" height="150" fill="#7A5033"/>
      <rect x="506" y="148" width="10" height="150" fill="#7A5033"/>
      <rect x="524" y="148" width="10" height="150" fill="#7A5033"/>
      <rect x="542" y="148" width="10" height="150" fill="#7A5033"/>
      <!-- Ground floor entrance and parking bay -->
      <rect x="236" y="268" width="110" height="120" fill="#E7DFD2" stroke="#8C623D" stroke-width="1.5"/>
      <rect x="248" y="280" width="86" height="108" fill="#6F4C33"/>
      <rect x="372" y="268" width="90" height="74" fill="#DDE4E9" stroke="#3B3835" stroke-width="2"/>

      <!-- Left boundary / compound wall -->
      <rect x="98" y="308" width="142" height="80" fill="#DFD5C5" stroke="#B2A592" stroke-width="1.4"/>
      <rect x="92" y="298" width="154" height="12" fill="#B38E4F"/>
      <!-- Right boundary / compound wall -->
      <rect x="558" y="308" width="144" height="80" fill="#DFD5C5" stroke="#B2A592" stroke-width="1.4"/>
      <rect x="552" y="298" width="156" height="12" fill="#B38E4F"/>

      <!-- Gate pillars and modern metal gate -->
      <rect x="236" y="284" width="24" height="104" fill="#B9AD9B" stroke="#8E816F" stroke-width="1.2"/>
      <rect x="538" y="284" width="24" height="104" fill="#B9AD9B" stroke="#8E816F" stroke-width="1.2"/>
      <rect x="260" y="304" width="278" height="84" fill="#2E2C2A" opacity="0.92"/>
      <line x1="288" y1="304" x2="288" y2="388" stroke="#B38E4F" stroke-width="2"/>
      <line x1="316" y1="304" x2="316" y2="388" stroke="#B38E4F" stroke-width="2"/>
      <line x1="344" y1="304" x2="344" y2="388" stroke="#B38E4F" stroke-width="2"/>
      <line x1="372" y1="304" x2="372" y2="388" stroke="#B38E4F" stroke-width="2"/>
      <line x1="399" y1="304" x2="399" y2="388" stroke="#FAF7F1" stroke-width="3"/>
      <line x1="426" y1="304" x2="426" y2="388" stroke="#B38E4F" stroke-width="2"/>
      <line x1="454" y1="304" x2="454" y2="388" stroke="#B38E4F" stroke-width="2"/>
      <line x1="482" y1="304" x2="482" y2="388" stroke="#B38E4F" stroke-width="2"/>
      <line x1="510" y1="304" x2="510" y2="388" stroke="#B38E4F" stroke-width="2"/>

      <!-- Subtle architectural drainage channel -->
      <rect x="98" y="426" width="604" height="6" fill="#7D8890" opacity="0.65"/>
    </g>`,
    "#ECE5DB",
    "#6F4C33"
  ),
};

for (const [filename, svg] of Object.entries(plates)) {
  fs.writeFileSync(path.join(outDir, filename), svg, "utf8");
}

console.log(`Generated ${Object.keys(plates).length} architectural material plates in public/images.`);
