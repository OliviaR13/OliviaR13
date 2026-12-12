#!/usr/bin/env node
/**
 * Profile asset generator (Tokyo Metro Line Map & Enamel Station Signage).
 *
 * Every SVG in `assets/` (excluding `assets/fonts/`) is generated from the
 * design tokens and content config below so dark and light variants stay
 * strictly synchronized. Do not edit generated `.svg` files by hand.
 *
 *   node scripts/build-assets.mjs     (or: npm run build)
 *
 * Constraints (GitHub renders README SVGs inside <img>):
 *   - No external font URLs or JavaScript; WOFF2 latin fonts from `assets/fonts/`
 *     are embedded as base64 @font-face rules with CJK system fallbacks.
 *   - Links live in README.md outside <img>.
 *   - Only the primary Olivia Line route map carries orchestrated motion, and
 *     `@media (prefers-reduced-motion: reduce)` disables all animation.
 */
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'assets');
const FONTS_DIR = join(OUT, 'fonts');

/* ------------------------------------------------------------------ */
/* Design tokens                                                       */
/* ------------------------------------------------------------------ */

const SANS = `'Schibsted Grotesk', 'Hiragino Kaku Gothic ProN', 'Noto Sans CJK JP', 'Noto Sans JP', 'Helvetica Neue', Arial, sans-serif`;
const MONO = `'JetBrains Mono', ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace`;

const THEMES = {
  dark: {
    ground: '#14181D',
    surface: '#1C2229',
    surfaceAlt: '#232A33',
    ink: '#F4F5F0',
    muted: '#B4BEC8',
    faint: '#8C98A4',
    rule: '#2E3742',
    trackBg: '#2A333D',
    railCore: '#14181D',
    lines: {
      emerald: '#19B885',
      cobalt: '#3898EC',
      violet: '#9D7AF2',
      vermilion: '#F06A47',
    },
    tints: {
      emerald: '#162D27',
      cobalt: '#162839',
      violet: '#23203A',
      vermilion: '#33201B',
    },
  },
  light: {
    ground: '#F6F5F0',
    surface: '#FFFFFF',
    surfaceAlt: '#ECEAE2',
    ink: '#14181D',
    muted: '#47525E',
    faint: '#5A6572',
    rule: '#D8D5CC',
    trackBg: '#E2DFD5',
    railCore: '#FFFFFF',
    lines: {
      emerald: '#009B6B',
      cobalt: '#0074BE',
      violet: '#7A49E0',
      vermilion: '#E4522C',
    },
    tints: {
      emerald: '#E6F5EF',
      cobalt: '#E6F1FA',
      violet: '#F0EBFC',
      vermilion: '#FCECE7',
    },
  },
};

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const PROFILE = {
  handle: 'OliviaR13',
  lineCode: 'OL',
  stationCode: '00',
  prevJa: '渋谷',
  prevEn: 'Shibuya',
  nextJa: '秋葉原',
  nextEn: 'Akihabara',
  subtitle: 'Independent Developer · Tokyo · 東京',
  lead: 'Software, product design & everyday technology.',
  actionTitle: 'Follow @OliviaR13',
  actionSub: 'Web · iOS · Motion · AI',
  footerTitle: 'Designed with curiosity. Built with intention.',
  footerSub: 'Olivia Line · Tokyo, Japan · @OliviaR13',
};

const PROJECTS = [
  {
    slug: 'myloon',
    code: '01',
    line: 'emerald',
    title: 'MyLoon',
    mapSub: 'プラグイン発見',
    boardSub: 'プラグイン発見 · Product & Web',
    desc: 'A curated Loon plugin discovery platform and one-click install box. Browse, search, save, and install plugins through a clean web experience.',
    tags: ['JavaScript', 'Cloudflare Pages', 'Web'],
    liveLabel: 'olivia-loon-box.pages.dev',
    motif: 'box',
  },
  {
    slug: 'apple-pickup-tracker',
    code: '02',
    line: 'cobalt',
    title: 'ApplePickupTracker',
    mapSub: 'ストア受取追跡',
    boardSub: 'ストア受取追跡 · iOS App',
    desc: 'An iOS companion for Apple Store pickup orders, bringing order updates into a native experience with system-level integrations.',
    tags: ['Swift', 'SwiftUI', 'iOS'],
    motif: 'track',
  },
  {
    slug: 'react-micro-interactions',
    code: '03',
    line: 'violet',
    title: 'react-micro-interactions',
    mapSub: '触感UI部品',
    boardSub: '触感UI部品 · 47 Components',
    desc: 'A collection of 47 polished React micro-interaction components focused on the tactile details that make interfaces feel alive.',
    tags: ['React', 'TypeScript', 'Motion'],
    motif: 'toggle',
  },
  {
    slug: 'claude-skills',
    code: '04',
    line: 'vermilion',
    title: 'Claude Skills',
    mapSub: 'AI設計スキル',
    boardSub: 'AI設計スキル · Design Systems',
    desc: 'Reusable visual design systems and interface skills that bring real, considered craft into AI-assisted workflows.',
    tags: ['Claude Skills', 'Design Systems', 'CSS'],
    motif: 'grid',
  },
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Approximate horizontal advance for Schibsted Grotesk + CJK fallback. */
function sansWidth(s, size) {
  let w = 0;
  for (const ch of s) {
    if (ch.charCodeAt(0) > 0x2e00) {
      w += size * 1.02;
    } else if ('ijlI.,!|:; '.includes(ch)) {
      w += size * 0.3;
    } else if ('mwMW@'.includes(ch)) {
      w += size * 0.84;
    } else if (ch >= 'A' && ch <= 'Z') {
      w += size * 0.66;
    } else {
      w += size * 0.54;
    }
  }
  return w;
}

/** Width-aware greedy line wrapper (SVG has no native text wrapping). */
function wrapByWidth(text, fontSize, maxWidthPx, maxLines) {
  const lines = [];
  let cur = '';
  for (const word of text.split(/\s+/)) {
    const candidate = cur ? `${cur} ${word}` : word;
    if (cur && sansWidth(candidate, fontSize) > maxWidthPx) {
      lines.push(cur);
      cur = word;
    } else {
      cur = candidate;
    }
  }
  if (cur) lines.push(cur);
  if (maxLines && lines.length > maxLines) {
    throw new Error(`Text "${text.slice(0, 32)}..." wrapped to ${lines.length} lines (max ${maxLines}).`);
  }
  return lines;
}

let FONT_CSS = '';
async function loadEmbeddedFonts() {
  const [groteskB64, monoB64] = await Promise.all([
    readFile(join(FONTS_DIR, 'schibsted-grotesk-latin.woff2')).then((b) => b.toString('base64')),
    readFile(join(FONTS_DIR, 'jetbrains-mono-latin.woff2')).then((b) => b.toString('base64')),
  ]);
  FONT_CSS = `
    @font-face {
      font-family: 'Schibsted Grotesk';
      font-style: normal;
      font-weight: 400 800;
      src: url('data:font/woff2;base64,${groteskB64}') format('woff2');
    }
    @font-face {
      font-family: 'JetBrains Mono';
      font-style: normal;
      font-weight: 400 700;
      src: url('data:font/woff2;base64,${monoB64}') format('woff2');
    }`;
}

const baseStyle = () => `${FONT_CSS}
    .sans { font-family: ${SANS}; }
    .mono { font-family: ${MONO}; font-variant-numeric: tabular-nums; }
    @media (prefers-reduced-motion: reduce) { * { animation: none !important; } }`;

const svg = ({ w, h, title, desc, style = '', defs = '', body }) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" role="img" aria-labelledby="t d">
  <title id="t">${esc(title)}</title>
  <desc id="d">${esc(desc)}</desc>
  <style>${baseStyle()}${style}
  </style>
  <defs>${defs}
  </defs>
${body}
</svg>
`;

/** Authentic Tokyo Metro double-ring station numbering roundel (mono reserved strictly for station codes). */
function roundel(t, { cx, cy, r = 21, color, line = 'OL', code }) {
  const ring = Math.max(4, Math.round(r * 0.23));
  const codeSize = Math.round(r * 0.62);
  const lineSize = Math.round(r * 0.42);
  return `<g>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="${t.surface}" stroke="${color}" stroke-width="${ring}"/>
      <text x="${cx}" y="${cy - r * 0.14}" text-anchor="middle" class="mono" font-size="${lineSize}" font-weight="700" letter-spacing="0.4" fill="${t.muted}">${esc(line)}</text>
      <text x="${cx}" y="${cy + r * 0.5}" text-anchor="middle" class="mono" font-size="${codeSize}" font-weight="700" fill="${t.ink}">${esc(code)}</text>
    </g>`;
}

/** Five-point geometric vector star (never a unicode glyph). */
function vectorStar(cx, cy, outerR, fill) {
  const innerR = outerR * 0.44;
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? outerR : innerR;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push(`${(cx + rad * Math.cos(angle)).toFixed(2)},${(cy + rad * Math.sin(angle)).toFixed(2)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}"/>`;
}

/* ------------------------------------------------------------------ */
/* Header: Station Nameplate + Olivia Line Route Map (640x344)         */
/* ------------------------------------------------------------------ */

function header(t) {
  const W = 640;
  const H = 344;
  const xs = [68, 198, 396, 568];
  const trackY = 242;
  const dividerSeg = W / 4;

  const style = `
    .train-car {
      transform: translateX(${xs[0]}px);
      animation: metroRide 18s cubic-bezier(0.22, 1, 0.36, 1) infinite;
    }
    @keyframes metroRide {
      0%, 8%   { transform: translateX(${xs[0]}px); }
      16%, 24% { transform: translateX(${xs[1]}px); }
      32%, 40% { transform: translateX(${xs[2]}px); }
      48%, 58% { transform: translateX(${xs[3]}px); }
      66%, 74% { transform: translateX(${xs[2]}px); }
      82%, 90% { transform: translateX(${xs[1]}px); }
      97%, 100%{ transform: translateX(${xs[0]}px); }
    }`;

  const defs = `
    <clipPath id="boardFrame"><rect width="${W}" height="${H}" rx="8"/></clipPath>`;

  const stations = PROJECTS.map((p, i) => {
    const x = xs[i];
    const c = t.lines[p.line];
    const titleSize = p.title.length > 20 ? 15 : 16;
    return `    <g>
      ${roundel(t, { cx: x, cy: trackY, r: 20, color: c, line: PROFILE.lineCode, code: p.code })}
      <text x="${x}" y="292" text-anchor="middle" class="sans" font-size="${titleSize}" font-weight="700" letter-spacing="-0.015em" fill="${t.ink}">${esc(p.title)}</text>
      <text x="${x}" y="315" text-anchor="middle" class="sans" font-size="14" font-weight="500" fill="${t.muted}">${esc(p.mapSub)}</text>
    </g>`;
  }).join('\n');

  const body = `  <g clip-path="url(#boardFrame)">
    <rect width="${W}" height="${H}" fill="${t.surface}"/>
    <!-- Upper station nameplate fascia -->
    <rect width="${W}" height="166" fill="${t.ground}"/>
    <rect width="${W}" height="8" fill="${t.lines.emerald}"/>

    <!-- Authentic Tokyo Metro adjacent station bar -->
    <g>
      <path d="M24 27L17 33L24 39" stroke="${t.muted}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="32" y="37" class="sans" font-size="14.5" font-weight="600" fill="${t.muted}">${esc(PROFILE.prevJa)} <tspan font-weight="500" fill="${t.faint}">${esc(PROFILE.prevEn)}</tspan></text>
    </g>
    <g>
      <text x="${W - 32}" y="37" text-anchor="end" class="sans" font-size="14.5" font-weight="600" fill="${t.muted}"><tspan font-weight="500" fill="${t.faint}">${esc(PROFILE.nextEn)}</tspan> ${esc(PROFILE.nextJa)}</text>
      <path d="M${W - 24} 27L${W - 17} 33L${W - 24} 39" stroke="${t.muted}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Primary station identity: OL-00 + OliviaR13 -->
    ${roundel(t, { cx: 48, cy: 98, r: 25, color: t.lines.emerald, line: PROFILE.lineCode, code: PROFILE.stationCode })}
    <text x="86" y="102" class="sans" font-size="44" font-weight="800" letter-spacing="-0.025em" fill="${t.ink}">${esc(PROFILE.handle)}</text>
    <text x="86" y="128" class="sans" font-size="15" font-weight="600" fill="${t.muted}">${esc(PROFILE.subtitle)}</text>
    <text x="86" y="150" class="sans" font-size="14.5" font-weight="400" fill="${t.faint}">${esc(PROFILE.lead)}</text>

    <!-- Flush right-hand fascia bay (no nested card, no eyebrow) -->
    <line x1="442" y1="52" x2="442" y2="152" stroke="${t.rule}" stroke-width="1.2"/>
    <g>
      ${vectorStar(464, 94, 7.5, t.lines.vermilion)}
      <text x="478" y="99" class="sans" font-size="16.5" font-weight="700" fill="${t.ink}">${esc(PROFILE.actionTitle)}</text>
      <text x="458" y="125" class="sans" font-size="14.5" font-weight="500" fill="${t.muted}">${esc(PROFILE.actionSub)}</text>
    </g>

    <!-- Four-line transit fascia bar -->
    <rect x="0" y="164" width="${dividerSeg}" height="6" fill="${t.lines.emerald}"/>
    <rect x="${dividerSeg}" y="164" width="${dividerSeg}" height="6" fill="${t.lines.cobalt}"/>
    <rect x="${dividerSeg * 2}" y="164" width="${dividerSeg}" height="6" fill="${t.lines.violet}"/>
    <rect x="${dividerSeg * 3}" y="164" width="${dividerSeg}" height="6" fill="${t.lines.vermilion}"/>

    <!-- Lower deck: Olivia Line Route Map -->
    <text x="24" y="198" class="sans" font-size="14.5" font-weight="700" letter-spacing="0.4" fill="${t.muted}">OLIVIA LINE · <tspan font-weight="600" fill="${t.faint}">路線図</tspan></text>
    <text x="${W - 24}" y="198" text-anchor="end" class="sans" font-size="14" font-weight="500" fill="${t.faint}">4 Stations · Web / iOS / Motion / AI</text>

    <!-- Track casing & line segments -->
    <line x1="36" y1="${trackY}" x2="${W - 36}" y2="${trackY}" stroke="${t.trackBg}" stroke-width="13" stroke-linecap="round"/>
    <line x1="40" y1="${trackY}" x2="${xs[0]}" y2="${trackY}" stroke="${t.lines.emerald}" stroke-width="7.5" stroke-linecap="round"/>
    <line x1="${xs[0]}" y1="${trackY}" x2="${xs[1]}" y2="${trackY}" stroke="${t.lines.emerald}" stroke-width="7.5"/>
    <line x1="${xs[1]}" y1="${trackY}" x2="${xs[2]}" y2="${trackY}" stroke="${t.lines.cobalt}" stroke-width="7.5"/>
    <line x1="${xs[2]}" y1="${trackY}" x2="${xs[3]}" y2="${trackY}" stroke="${t.lines.violet}" stroke-width="7.5"/>
    <line x1="${xs[3]}" y1="${trackY}" x2="${W - 44}" y2="${trackY}" stroke="${t.lines.vermilion}" stroke-width="7.5" stroke-linecap="round"/>
    <path d="M${W - 46} ${trackY - 5}L${W - 36} ${trackY}L${W - 46} ${trackY + 5}" stroke="${t.lines.vermilion}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="42" y1="${trackY}" x2="${W - 48}" y2="${trackY}" stroke="${t.railCore}" stroke-width="1.6" stroke-opacity="0.7"/>

    <!-- Single orchestrated train indicator -->
    <g class="train-car">
      <rect x="-18" y="${trackY - 35}" width="36" height="13" rx="4" fill="${t.ink}"/>
      <rect x="-15" y="${trackY - 26.5}" width="30" height="2" rx="1" fill="${t.lines.emerald}"/>
      <rect x="-12" y="${trackY - 32}" width="6.5" height="3.8" rx="1" fill="${t.surface}"/>
      <rect x="-3" y="${trackY - 32}" width="6.5" height="3.8" rx="1" fill="${t.surface}"/>
      <rect x="6" y="${trackY - 32}" width="6" height="3.8" rx="1" fill="${t.surface}"/>
      <path d="M-4 ${trackY - 22}L0 ${trackY - 18}L4 ${trackY - 22}Z" fill="${t.ink}"/>
    </g>

    <!-- 4 Station nodes -->
${stations}
  </g>
  <rect x="0.75" y="0.75" width="${W - 1.5}" height="${H - 1.5}" rx="7.25" stroke="${t.rule}" stroke-width="1.5"/>`;

  return svg({
    w: W,
    h: H,
    title: `${PROFILE.handle} — Tokyo Metro Olivia Line Route Map`,
    desc: `${PROFILE.subtitle}. ${PROFILE.lead} Stations: ${PROJECTS.map((p) => `${PROFILE.lineCode}-${p.code} ${p.title}`).join(', ')}.`,
    style,
    defs,
    body,
  });
}

/* ------------------------------------------------------------------ */
/* Flagship Bay: OL-01 MyLoon (640x224)                                */
/* ------------------------------------------------------------------ */

function flagshipBay(t, p) {
  const W = 640;
  const H = 224;
  const c = t.lines[p.line];
  const lines = wrapByWidth(p.desc, 15, 368, 4);

  let tagX = 24;
  const tags = p.tags
    .map((tag) => {
      const w = Math.round(sansWidth(tag, 14) + 28);
      const out = `    <g transform="translate(${tagX} 178)">
      <rect width="${w}" height="28" rx="4" fill="${t.ground}" stroke="${t.rule}" stroke-width="1.2"/>
      <circle cx="11.5" cy="14" r="3.5" fill="${c}"/>
      <text x="20" y="19" class="sans" font-size="14" font-weight="600" fill="${t.ink}">${esc(tag)}</text>
    </g>`;
      tagX += w + 8;
      return out;
    })
    .join('\n');

  if (tagX - 8 > 398) {
    throw new Error(`Flagship tags overflow left bay (${tagX - 8} > 398).`);
  }

  const defs = `
    <clipPath id="bayFrame"><rect width="${W}" height="${H}" rx="8"/></clipPath>`;

  const body = `  <g clip-path="url(#bayFrame)">
    <rect width="${W}" height="${H}" fill="${t.surface}"/>
    <rect width="${W}" height="6" fill="${c}"/>

    <!-- Left identity & description -->
    ${roundel(t, { cx: 44, cy: 46, r: 21, color: c, line: PROFILE.lineCode, code: p.code })}
    <text x="76" y="45" class="sans" font-size="24" font-weight="800" letter-spacing="-0.02em" fill="${t.ink}">${esc(p.title)}</text>
    <text x="76" y="66" class="sans" font-size="14.5" font-weight="500" fill="${t.muted}">${esc(p.boardSub)}</text>

${lines.map((l, i) => `    <text x="24" y="${96 + i * 21}" class="sans" font-size="15" font-weight="400" fill="${t.muted}">${esc(l)}</text>`).join('\n')}
${tags}

    <!-- Architectural divider -->
    <line x1="408" y1="22" x2="408" y2="${H - 22}" stroke="${t.rule}" stroke-width="1.2"/>

    <!-- Right flagship system schematic (plugin discovery -> one-click box) -->
    <g transform="translate(422 24)">
      <rect x="0" y="0" width="196" height="118" rx="6" fill="${t.ground}" stroke="${t.rule}" stroke-width="1.2"/>
      <!-- Top search/plugin modules -->
      <rect x="14" y="16" width="50" height="24" rx="4" fill="${t.surface}" stroke="${c}" stroke-width="1.6"/>
      <rect x="73" y="16" width="50" height="24" rx="4" fill="${t.surface}" stroke="${c}" stroke-width="1.6"/>
      <rect x="132" y="16" width="50" height="24" rx="4" fill="${t.surface}" stroke="${t.rule}" stroke-width="1.4"/>
      <circle cx="24" cy="28" r="2.8" fill="${c}"/>
      <circle cx="83" cy="28" r="2.8" fill="${c}"/>
      <circle cx="142" cy="28" r="2.8" fill="${t.faint}"/>
      <path d="M31 28H55M90 28H114M149 28H173" stroke="${t.muted}" stroke-width="1.6" stroke-linecap="round"/>
      <!-- Routing bus into install box -->
      <path d="M39 40V54H98M98 40V68" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="10" y="68" width="176" height="34" rx="5" fill="${t.tints.emerald}" stroke="${c}" stroke-width="1.8"/>
      <circle cx="23" cy="85" r="4" fill="${c}"/>
      <text x="33" y="89.5" class="sans" font-size="13" font-weight="700" fill="${t.ink}">One-Click Install Box</text>
    </g>

    <!-- Destination readout -->
    <g transform="translate(422 166)">
      <rect width="196" height="36" rx="5" fill="${t.surfaceAlt}" stroke="${t.rule}" stroke-width="1.2"/>
      <circle cx="13" cy="18" r="3.8" fill="${c}"/>
      <text x="23" y="22.5" class="sans" font-size="12.5" font-weight="600" fill="${t.ink}">${esc(p.liveLabel)}</text>
    </g>
  </g>
  <rect x="0.75" y="0.75" width="${W - 1.5}" height="${H - 1.5}" rx="7.25" stroke="${t.rule}" stroke-width="1.5"/>`;

  return svg({
    w: W,
    h: H,
    title: `${PROFILE.lineCode}-${p.code} ${p.title}`,
    desc: p.desc,
    defs,
    body,
  });
}

/* ------------------------------------------------------------------ */
/* Platform Timetable Strips: OL-02..OL-04 (640x184 each)              */
/* ------------------------------------------------------------------ */

const STRIP_MOTIFS = {
  track: (t, c) => `
    <path d="M8 22H92" stroke="${t.rule}" stroke-width="3" stroke-linecap="round"/>
    <path d="M8 22H62" stroke="${c}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="12" cy="22" r="5.5" fill="${c}"/>
    <circle cx="50" cy="22" r="5.5" fill="${c}"/>
    <circle cx="88" cy="22" r="5.5" fill="${t.surface}" stroke="${t.rule}" stroke-width="2.4"/>`,

  toggle: (t, c) => `
    <rect x="18" y="8" width="60" height="28" rx="14" fill="${t.tints.violet}" stroke="${c}" stroke-width="2"/>
    <circle cx="62" cy="22" r="9.5" fill="${c}"/>
    <circle cx="62" cy="22" r="3.5" fill="${t.surface}"/>
    <path d="M28 22H40" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`,

  grid: (t, c) => `
    <rect x="14" y="4" width="32" height="16" rx="3" fill="${t.tints.vermilion}" stroke="${c}" stroke-width="1.6"/>
    <rect x="52" y="4" width="32" height="16" rx="3" fill="${t.ground}" stroke="${t.rule}" stroke-width="1.6"/>
    <rect x="14" y="24" width="32" height="16" rx="3" fill="${t.ground}" stroke="${t.rule}" stroke-width="1.6"/>
    <rect x="52" y="24" width="32" height="16" rx="3" fill="${t.tints.vermilion}" stroke="${c}" stroke-width="1.6"/>
    <circle cx="24" cy="12" r="2.5" fill="${c}"/>
    <circle cx="62" cy="32" r="2.5" fill="${c}"/>`,
};

function platformStrip(t, p) {
  const W = 640;
  const H = 184;
  const c = t.lines[p.line];
  const lines = wrapByWidth(p.desc, 15, 396, 3);
  const titleSize = p.title.length > 20 ? 20 : 22;

  let chipX = 76;
  const chips = p.tags
    .map((tag) => {
      const w = Math.round(sansWidth(tag, 13.5) + 26);
      const chip = `    <g transform="translate(${chipX} 142)">
      <rect width="${w}" height="26" rx="4" fill="${t.ground}" stroke="${t.rule}" stroke-width="1.2"/>
      <circle cx="11" cy="13" r="3.2" fill="${c}"/>
      <text x="19" y="17.5" class="sans" font-size="13.5" font-weight="600" fill="${t.ink}">${esc(tag)}</text>
    </g>`;
      chipX += w + 8;
      return chip;
    })
    .join('\n');

  if (chipX - 8 > 474) {
    throw new Error(`Platform strip chips for "${p.slug}" overflow left bay (${chipX - 8} > 474).`);
  }

  const defs = `
    <clipPath id="stripFrame"><rect width="${W}" height="${H}" rx="8"/></clipPath>`;

  const body = `  <g clip-path="url(#stripFrame)">
    <rect width="${W}" height="${H}" fill="${t.surface}"/>
    <rect width="${W}" height="5" fill="${c}"/>

    <!-- Left station roundel + heading + description + transfer chips -->
    ${roundel(t, { cx: 44, cy: 50, r: 21, color: c, line: PROFILE.lineCode, code: p.code })}
    <text x="76" y="44" class="sans" font-size="${titleSize}" font-weight="800" letter-spacing="-0.02em" fill="${t.ink}">${esc(p.title)}</text>
    <text x="76" y="65" class="sans" font-size="14.5" font-weight="500" fill="${t.muted}">${esc(p.boardSub)}</text>

${lines.map((l, i) => `    <text x="76" y="${91 + i * 20}" class="sans" font-size="15" font-weight="400" fill="${t.muted}">${esc(l)}</text>`).join('\n')}
${chips}

    <!-- Right platform schematic bay -->
    <line x1="488" y1="20" x2="488" y2="${H - 20}" stroke="${t.rule}" stroke-width="1.2"/>
    <g transform="translate(509 64) scale(1.12)">${STRIP_MOTIFS[p.motif](t, c)}
    </g>
  </g>
  <rect x="0.75" y="0.75" width="${W - 1.5}" height="${H - 1.5}" rx="7.25" stroke="${t.rule}" stroke-width="1.5"/>`;

  return svg({
    w: W,
    h: H,
    title: `${PROFILE.lineCode}-${p.code} ${p.title}`,
    desc: p.desc,
    defs,
    body,
  });
}

/* ------------------------------------------------------------------ */
/* Footer: Terminal Signboard (640x96)                                 */
/* ------------------------------------------------------------------ */

function footer(t) {
  const W = 640;
  const H = 96;
  const seg = W / 4;

  const defs = `
    <clipPath id="footerFrame"><rect width="${W}" height="${H}" rx="8"/></clipPath>`;

  const body = `  <g clip-path="url(#footerFrame)">
    <rect width="${W}" height="${H}" fill="${t.surface}"/>
    <rect x="0" y="0" width="${seg}" height="5" fill="${t.lines.emerald}"/>
    <rect x="${seg}" y="0" width="${seg}" height="5" fill="${t.lines.cobalt}"/>
    <rect x="${seg * 2}" y="0" width="${seg}" height="5" fill="${t.lines.violet}"/>
    <rect x="${seg * 3}" y="0" width="${seg}" height="5" fill="${t.lines.vermilion}"/>

    <text x="${W / 2}" y="46" text-anchor="middle" class="sans" font-size="18.5" font-weight="700" letter-spacing="-0.01em" fill="${t.ink}">${esc(PROFILE.footerTitle)}</text>
    <text x="${W / 2}" y="72" text-anchor="middle" class="sans" font-size="14.5" font-weight="500" fill="${t.muted}">${esc(PROFILE.footerSub)}</text>
  </g>
  <rect x="0.75" y="0.75" width="${W - 1.5}" height="${H - 1.5}" rx="7.25" stroke="${t.rule}" stroke-width="1.5"/>`;

  return svg({
    w: W,
    h: H,
    title: PROFILE.footerTitle,
    desc: PROFILE.footerSub,
    defs,
    body,
  });
}

/* ------------------------------------------------------------------ */
/* Build                                                               */
/* ------------------------------------------------------------------ */

async function main() {
  await loadEmbeddedFonts();
  await mkdir(join(OUT, 'cards'), { recursive: true });

  // Clean generated SVGs without touching assets/fonts/
  for (const entry of await readdir(OUT)) {
    if (entry.endsWith('.svg')) await rm(join(OUT, entry));
  }
  for (const entry of await readdir(join(OUT, 'cards'))) {
    if (entry.endsWith('.svg')) await rm(join(OUT, 'cards', entry));
  }

  const files = {};
  for (const [name, t] of Object.entries(THEMES)) {
    files[`header-${name}.svg`] = header(t);
    files[`footer-${name}.svg`] = footer(t);
    files[`cards/bay-${PROJECTS[0].slug}-${name}.svg`] = flagshipBay(t, PROJECTS[0]);
    for (const p of PROJECTS.slice(1)) {
      files[`cards/${p.slug}-${name}.svg`] = platformStrip(t, p);
    }
  }

  for (const [rel, content] of Object.entries(files)) {
    const path = join(OUT, rel);
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, content);
  }
  console.log(`Built ${Object.keys(files).length} assets → assets/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
