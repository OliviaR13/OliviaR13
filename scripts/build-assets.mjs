#!/usr/bin/env node
/**
 * Profile asset generator.
 *
 * Every SVG in `assets/` is generated from the theme + content config below,
 * so dark and light variants always stay in sync. Do not edit the SVGs by hand.
 *
 *   node scripts/build-assets.mjs     (or: npm run build)
 *
 * Notes on constraints (GitHub renders these through <img>):
 *   - No external fonts or scripts; only system font stacks.
 *   - CSS keyframe animations are supported; links inside SVGs are not.
 *   - All motion is disabled under `prefers-reduced-motion: reduce`.
 */
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'assets');

/* ------------------------------------------------------------------ */
/* Design tokens                                                       */
/* ------------------------------------------------------------------ */

const SANS = `-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', Helvetica, Arial, sans-serif`;
const MONO = `ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace`;

const THEMES = {
  dark: {
    bg: '#05080A',
    bg2: '#0A1214',
    panel: '#0B1315',
    line: '#1B2B2D',
    text: '#ECF7F3',
    muted: '#93ABA4',
    faint: '#4E6560',
    grid: '#1A3A33',
    a1: '#3FF2C0', // mint
    a2: '#38BDF8', // sky
    a3: '#A78BFA', // violet
    glow: 0.55,
  },
  light: {
    bg: '#F7F5EF',
    bg2: '#EEEBE2',
    panel: '#FFFFFF',
    line: '#DDD9CD',
    text: '#0B1412',
    muted: '#4F625C',
    faint: '#A0AAA4',
    grid: '#CFCABB',
    a1: '#0A9E78',
    a2: '#0284C7',
    a3: '#6D4AE0',
    glow: 0.3,
  },
};

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const PROFILE = {
  handle: 'OliviaR13',
  label: 'INDEPENDENT DEVELOPER · TOKYO, JAPAN',
  tagline: 'Software, product design & everyday technology.',
  command: '$ build --practical --tactile --effortless',
  footer: 'Designed with curiosity. Built with intention.',
  footnote: 'OliviaR13 · Tokyo · Design × Code',
};

const PROJECTS = [
  {
    slug: 'myloon',
    index: '01',
    kind: 'PRODUCT · WEB',
    title: 'MyLoon',
    desc: 'A curated Loon plugin discovery platform and one-click install box. Browse, search, save, and install plugins through a clean web experience.',
    tags: ['JavaScript', 'Cloudflare Pages', 'Web'],
    accent: 'a1',
    motif: 'box',
  },
  {
    slug: 'apple-pickup-tracker',
    index: '02',
    kind: 'APP · APPLE ECOSYSTEM',
    title: 'ApplePickupTracker',
    desc: 'An iOS companion for Apple Store pickup orders, bringing order updates into a native experience with system-level integrations.',
    tags: ['Swift', 'SwiftUI', 'iOS'],
    accent: 'a2',
    motif: 'track',
  },
  {
    slug: 'react-micro-interactions',
    index: '03',
    kind: 'COMPONENTS · FRONTEND',
    title: 'react-micro-interactions',
    desc: 'A collection of 47 polished React micro-interaction components focused on the tactile details that make interfaces feel alive.',
    tags: ['React', 'TypeScript', 'Motion'],
    accent: 'a3',
    motif: 'toggle',
  },
  {
    slug: 'claude-skills',
    index: '04',
    kind: 'AI · DESIGN ENGINEERING',
    title: 'Claude Skills',
    desc: 'Reusable visual design systems and interface skills that bring real, considered craft into AI-assisted workflows.',
    tags: ['Claude Skills', 'Design Systems', 'CSS'],
    accent: 'a1',
    motif: 'spark',
  },
];

const STACK = [
  ['TypeScript', 'JavaScript', 'React', 'HTML5', 'CSS', 'Motion', 'Swift', 'SwiftUI', 'iOS'],
  ['Cloudflare', 'GitHub Actions', 'Product Design', 'UI Engineering', 'Micro-interactions', 'Design Systems', 'AI-Assisted Workflows'],
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Greedy word wrap by character count (SVG has no native text wrapping). */
function wrap(text, max) {
  const lines = [];
  let cur = '';
  for (const word of text.split(/\s+/)) {
    if (cur && (cur + ' ' + word).length > max) {
      lines.push(cur);
      cur = word;
    } else {
      cur = cur ? `${cur} ${word}` : word;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

/** Rough advance width for a monospace string. */
const monoWidth = (s, size) => s.length * size * 0.6;

const baseStyle = () => `
    .sans { font-family: ${SANS}; }
    .mono { font-family: ${MONO}; }
    @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: .25; } }
    @keyframes breathe { 0%,100% { opacity: .55; } 50% { opacity: 1; } }
    @keyframes spin { to { transform: rotate(360deg); } }
    @keyframes blink { 0%,49% { opacity: 1; } 50%,100% { opacity: 0; } }
    @media (prefers-reduced-motion: reduce) { * { animation: none !important; } }`;

const svg = ({ w, h, title, desc, style, defs = '', body }) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" role="img" aria-labelledby="t d">
  <title id="t">${esc(title)}</title>
  <desc id="d">${esc(desc)}</desc>
  <style>${baseStyle()}${style ?? ''}
  </style>
  <defs>${defs}
  </defs>
${body}
</svg>
`;

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

function header(t) {
  const W = 1000;
  const H = 340;
  const cx = 810;
  const cy = 170;
  const caretX = 60 + monoWidth(PROFILE.command, 15) + 6;

  const style = `
    .aurora { animation: drift 16s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
    .aurora.b { animation-duration: 21s; animation-delay: -6s; }
    .aurora.c { animation-duration: 26s; animation-delay: -12s; }
    @keyframes drift { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-48px,28px) scale(1.12); } }
    .orbit { transform-origin: ${cx}px ${cy}px; animation: spin 18s linear infinite; }
    .orbit.slow { animation-duration: 34s; animation-direction: reverse; }
    .orbit.fast { animation-duration: 9s; }
    .core { transform-box: fill-box; transform-origin: center; animation: core 3.2s ease-in-out infinite; }
    @keyframes core { 0%,100% { transform: scale(.85); opacity: .7; } 50% { transform: scale(1.15); opacity: 1; } }
    .dot { animation: pulse 2s ease-in-out infinite; }
    .caret { animation: blink 1.05s steps(1) infinite; }`;

  const defs = `
    <clipPath id="frame"><rect width="${W}" height="${H}" rx="24"/></clipPath>
    <linearGradient id="bg" x1="0" y1="0" x2="${W}" y2="${H}" gradientUnits="userSpaceOnUse">
      <stop stop-color="${t.bg}"/><stop offset="1" stop-color="${t.bg2}"/>
    </linearGradient>
    <linearGradient id="name" x1="56" y1="0" x2="420" y2="0" gradientUnits="userSpaceOnUse" spreadMethod="reflect">
      <stop stop-color="${t.a1}"/><stop offset=".5" stop-color="${t.a2}"/><stop offset="1" stop-color="${t.a3}"/>
      <animateTransform attributeName="gradientTransform" type="translate" values="0 0;364 0;0 0" dur="10s" repeatCount="indefinite"/>
    </linearGradient>
    <radialGradient id="core" cx=".5" cy=".5" r=".5">
      <stop stop-color="${t.a1}" stop-opacity=".9"/><stop offset="1" stop-color="${t.a1}" stop-opacity="0"/>
    </radialGradient>
    <filter id="blur" filterUnits="userSpaceOnUse" x="-200" y="-200" width="${W + 400}" height="${H + 400}">
      <feGaussianBlur stdDeviation="60"/>
    </filter>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="1" fill="${t.grid}"/>
    </pattern>
    <linearGradient id="fadeG" x1="0" y1="0" x2="${W}" y2="0" gradientUnits="userSpaceOnUse">
      <stop stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity=".9"/>
    </linearGradient>
    <mask id="fade"><rect width="${W}" height="${H}" fill="url(#fadeG)"/></mask>`;

  const body = `  <g clip-path="url(#frame)">
    <rect width="${W}" height="${H}" fill="url(#bg)"/>
    <g filter="url(#blur)" opacity="${t.glow}">
      <circle class="aurora" cx="790" cy="70" r="150" fill="${t.a1}"/>
      <circle class="aurora b" cx="930" cy="300" r="130" fill="${t.a3}"/>
      <circle class="aurora c" cx="560" cy="350" r="110" fill="${t.a2}"/>
    </g>
    <rect width="${W}" height="${H}" fill="url(#dots)" mask="url(#fade)"/>

    <!-- orbit system -->
    <g stroke="${t.line}">
      <circle cx="${cx}" cy="${cy}" r="62"/>
      <circle cx="${cx}" cy="${cy}" r="104" stroke-dasharray="2 8"/>
      <circle cx="${cx}" cy="${cy}" r="146" stroke-dasharray="1 6"/>
      <path d="M${cx - 170} ${cy}H${cx + 170}M${cx} ${cy - 160}V${cy + 160}" stroke-opacity=".5"/>
    </g>
    <g class="orbit fast"><circle cx="${cx}" cy="${cy + 62}" r="3.5" fill="${t.a2}"/></g>
    <g class="orbit"><circle cx="${cx + 104}" cy="${cy}" r="5" fill="${t.a1}"/><circle cx="${cx - 104}" cy="${cy}" r="2.5" fill="${t.text}" opacity=".6"/></g>
    <g class="orbit slow"><circle cx="${cx}" cy="${cy - 146}" r="4" fill="${t.a3}"/></g>
    <circle class="core" cx="${cx}" cy="${cy}" r="34" fill="url(#core)"/>
    <circle cx="${cx}" cy="${cy}" r="7" fill="${t.a1}"/>

    <!-- copy -->
    <g>
      <circle class="dot" cx="64" cy="86" r="4" fill="${t.a1}"/>
      <text x="78" y="91" class="mono" font-size="13" letter-spacing="2.5" fill="${t.muted}">${esc(PROFILE.label)}</text>
    </g>
    <text class="sans" x="54" y="182" font-size="92" font-weight="800" letter-spacing="-3.5" fill="url(#name)">${esc(PROFILE.handle)}</text>
    <text class="sans" x="58" y="228" font-size="21" fill="${t.text}" opacity=".86">${esc(PROFILE.tagline)}</text>
    <g>
      <text x="60" y="280" class="mono" font-size="15" fill="${t.faint}">${esc(PROFILE.command)}</text>
      <rect class="caret" x="${caretX}" y="267" width="9" height="17" rx="1.5" fill="${t.a1}"/>
    </g>
  </g>
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="23.5" stroke="${t.line}"/>`;

  return svg({
    w: W,
    h: H,
    title: `${PROFILE.handle} — Independent Developer`,
    desc: `${PROFILE.tagline} Based in Tokyo, Japan.`,
    style,
    defs,
    body,
  });
}

/* ------------------------------------------------------------------ */
/* Project cards                                                       */
/* ------------------------------------------------------------------ */

/** Small animated illustration per project, drawn inside a 92×72 box. */
const MOTIFS = {
  // A plugin dropping into an install box.
  box: (t, c) => `
      <style>
        .drop { animation: drop 2.4s cubic-bezier(.5,0,.75,0) infinite; }
        @keyframes drop { 0% { transform: translateY(-6px); opacity: 0; } 15% { opacity: 1; } 70% { transform: translateY(30px); opacity: 1; } 85%,100% { transform: translateY(34px); opacity: 0; } }
        .lid { transform-box: fill-box; transform-origin: center; animation: lid 2.4s ease-in-out infinite; }
        @keyframes lid { 0%,65%,100% { transform: scaleX(1); } 78% { transform: scaleX(1.25); } }
      </style>
      <rect x="24" y="34" width="44" height="34" rx="8" stroke="${c}" stroke-width="2"/>
      <path class="lid" d="M30 34h32" stroke="${c}" stroke-width="3" stroke-linecap="round"/>
      <rect class="drop" x="40" y="4" width="12" height="12" rx="3.5" fill="${c}"/>`,

  // Order progress moving through pickup stages.
  track: (t, c) => `
      <style>
        .prog { stroke-dasharray: 80; animation: prog 3.6s ease-in-out infinite; }
        @keyframes prog { 0% { stroke-dashoffset: 80; } 70%,100% { stroke-dashoffset: 0; } }
        .stop2 { animation: on 3.6s steps(1) infinite; } .stop3 { animation: on3 3.6s steps(1) infinite; }
        @keyframes on { 0%,34% { fill: ${t.line}; } 35%,100% { fill: ${c}; } }
        @keyframes on3 { 0%,69% { fill: ${t.line}; } 70%,100% { fill: ${c}; } }
      </style>
      <path d="M6 38h80" stroke="${t.line}" stroke-width="4" stroke-linecap="round"/>
      <path class="prog" d="M6 38h80" stroke="${c}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="6" cy="38" r="7" fill="${c}"/>
      <circle class="stop2" cx="46" cy="38" r="7" fill="${t.line}"/>
      <circle class="stop3" cx="86" cy="38" r="7" fill="${t.line}"/>`,

  // A toggle switch flipping on and off.
  toggle: (t, c) => `
      <style>
        .track { animation: tfill 2.8s ease-in-out infinite; }
        .knob { animation: knob 2.8s cubic-bezier(.5,1.6,.4,1) infinite; }
        @keyframes tfill { 0%,40%,100% { fill: ${t.line}; } 50%,90% { fill: ${c}; } }
        @keyframes knob { 0%,40%,100% { transform: translateX(0); } 50%,90% { transform: translateX(30px); } }
      </style>
      <rect class="track" x="14" y="20" width="66" height="36" rx="18" fill="${t.line}"/>
      <circle class="knob" cx="32" cy="38" r="13" fill="${t.panel}"/>`,

  // A rotating four-point spark with twinkles.
  spark: (t, c) => `
      <style>
        .spark { transform-box: fill-box; transform-origin: center; animation: spark 6s ease-in-out infinite; }
        @keyframes spark { 0% { transform: rotate(0) scale(.9); } 50% { transform: rotate(90deg) scale(1.08); } 100% { transform: rotate(180deg) scale(.9); } }
        .tw { animation: pulse 1.8s ease-in-out infinite; } .tw.b { animation-delay: -.9s; }
      </style>
      <defs><linearGradient id="sg" x1="16" y1="6" x2="76" y2="66" gradientUnits="userSpaceOnUse"><stop stop-color="${t.a1}"/><stop offset=".5" stop-color="${t.a2}"/><stop offset="1" stop-color="${t.a3}"/></linearGradient></defs>
      <path class="spark" d="M46 6C48 26 56 34 76 36C56 38 48 46 46 66C44 46 36 38 16 36C36 34 44 26 46 6Z" fill="url(#sg)"/>
      <circle class="tw" cx="80" cy="12" r="3" fill="${t.a3}"/>
      <circle class="tw b" cx="12" cy="62" r="2.5" fill="${t.a2}"/>`,
};

function card(t, p) {
  const W = 480;
  const H = 280;
  const c = t[p.accent];
  const lines = wrap(p.desc, 60);
  if (lines.length > 3) throw new Error(`Description for "${p.slug}" wraps to ${lines.length} lines (max 3).`);
  const titleSize = p.title.length > 20 ? 26 : 30;

  let tagX = 28;
  const tags = p.tags
    .map((tag) => {
      const w = monoWidth(tag, 12) + 22;
      const out = `    <g transform="translate(${tagX} 228)"><rect width="${w}" height="26" rx="13" fill="${c}" fill-opacity=".1" stroke="${c}" stroke-opacity=".35"/><text x="11" y="17.5" class="mono" font-size="12" fill="${c}">${esc(tag)}</text></g>`;
      tagX += w + 8;
      return out;
    })
    .join('\n');

  const style = `
    .glow { animation: breathe 5s ease-in-out infinite; }
    .sweep { animation: sweep 4.5s cubic-bezier(.6,0,.4,1) infinite; }
    @keyframes sweep { from { transform: translateX(-160px); } to { transform: translateX(${W + 20}px); } }`;

  const defs = `
    <clipPath id="frame"><rect width="${W}" height="${H}" rx="20"/></clipPath>
    <radialGradient id="glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(${W - 40} 20) scale(260 200)">
      <stop stop-color="${c}" stop-opacity=".22"/><stop offset="1" stop-color="${c}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="sw" x1="0" y1="0" x2="160" y2="0" gradientUnits="userSpaceOnUse">
      <stop stop-color="${c}" stop-opacity="0"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/>
    </linearGradient>`;

  const body = `  <g clip-path="url(#frame)">
    <rect width="${W}" height="${H}" fill="${t.panel}"/>
    <rect class="glow" width="${W}" height="${H}" fill="url(#glow)"/>
    <rect class="sweep" y="${H - 3}" width="160" height="3" fill="url(#sw)"/>
  </g>
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="19.5" stroke="${t.line}"/>
  <text x="28" y="46" class="mono" font-size="12" letter-spacing="2"><tspan fill="${c}" font-weight="700">${p.index}</tspan><tspan fill="${t.muted}"> / ${esc(p.kind)}</tspan></text>
  <g transform="translate(${W - 120} 22)">${MOTIFS[p.motif](t, c)}
  </g>
  <text x="26" y="128" class="sans" font-size="${titleSize}" font-weight="750" letter-spacing="-.8" fill="${t.text}">${esc(p.title)}</text>
${lines.map((l, i) => `  <text x="28" y="${160 + i * 21}" class="sans" font-size="14.5" fill="${t.muted}">${esc(l)}</text>`).join('\n')}
${tags}`;

  return svg({ w: W, h: H, title: p.title, desc: p.desc, style, defs, body });
}

/* ------------------------------------------------------------------ */
/* Stack marquee                                                       */
/* ------------------------------------------------------------------ */

function stack(t) {
  const W = 1000;
  const H = 200;
  const chipH = 40;
  const gap = 12;
  const accents = ['a1', 'a2', 'a3'];

  const rows = STACK.map((items, r) => {
    const widths = items.map((s) => s.length * 15 * 0.56 + 44);
    const unit = widths.reduce((a, b) => a + b + gap, 0);
    const copies = Math.ceil((W + unit) / unit);
    let x = 0;
    const chips = [];
    for (let k = 0; k < copies; k++) {
      items.forEach((s, i) => {
        const c = t[accents[(i + r) % 3]];
        chips.push(
          `<g transform="translate(${x.toFixed(1)} 0)"><rect width="${widths[i].toFixed(1)}" height="${chipH}" rx="20" fill="${t.panel}" stroke="${t.line}"/><circle cx="20" cy="20" r="4" fill="${c}"/><text x="32" y="25.5" class="sans" font-size="15" font-weight="600" fill="${t.text}">${esc(s)}</text></g>`,
        );
        x += widths[i] + gap;
      });
    }
    return { unit, chips };
  });

  const style = `
${rows.map((r, i) => `    .row${i} { animation: m${i} ${(r.unit / 28).toFixed(1)}s linear infinite${i % 2 ? ' reverse' : ''}; }
    @keyframes m${i} { to { transform: translateX(-${r.unit.toFixed(1)}px); } }`).join('\n')}`;

  const defs = `
    <linearGradient id="edge" x1="0" y1="0" x2="${W}" y2="0" gradientUnits="userSpaceOnUse">
      <stop stop-color="#fff" stop-opacity="0"/><stop offset=".08" stop-color="#fff"/><stop offset=".92" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <mask id="edges"><rect width="${W}" height="${H}" fill="url(#edge)"/></mask>`;

  const body = `  <text x="${W / 2}" y="26" text-anchor="middle" class="mono" font-size="12" letter-spacing="3" fill="${t.muted}">TOOLS · PLATFORMS · FOCUS</text>
  <g mask="url(#edges)">
${rows.map((r, i) => `    <g transform="translate(0 ${54 + i * (chipH + 22)})"><g class="row${i}">\n      ${r.chips.join('\n      ')}\n    </g></g>`).join('\n')}
  </g>`;

  return svg({
    w: W,
    h: H,
    title: 'Stack & Craft',
    desc: STACK.flat().join(', '),
    style,
    defs,
    body,
  });
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

function footer(t) {
  const W = 1000;
  const H = 150;

  const wave = (y, amp, period) => {
    let d = `M0 ${y} q${period / 4} ${-amp} ${period / 2} 0`;
    for (let x = period / 2; x < W + period * 2; x += period / 2) d += ` t${period / 2} 0`;
    return d;
  };

  const waves = [
    { y: 40, amp: 14, period: 200, c: t.a1, o: 0.5, dur: 9 },
    { y: 48, amp: 10, period: 160, c: t.a2, o: 0.35, dur: 7 },
    { y: 56, amp: 8, period: 240, c: t.a3, o: 0.3, dur: 12 },
  ];

  const style = `
${waves.map((w, i) => `    .w${i} { animation: w${i} ${w.dur}s linear infinite; }
    @keyframes w${i} { to { transform: translateX(-${w.period}px); } }`).join('\n')}`;

  const body = `  <g stroke-width="1.6" stroke-linecap="round">
${waves.map((w, i) => `    <path class="w${i}" d="${wave(w.y, w.amp, w.period)}" stroke="${w.c}" stroke-opacity="${w.o}"/>`).join('\n')}
  </g>
  <text x="${W / 2}" y="108" text-anchor="middle" class="sans" font-size="19" font-weight="600" fill="${t.text}">${esc(PROFILE.footer)}</text>
  <text x="${W / 2}" y="134" text-anchor="middle" class="mono" font-size="12" letter-spacing="2" fill="${t.faint}">${esc(PROFILE.footnote)}</text>`;

  return svg({ w: W, h: H, title: PROFILE.footer, desc: PROFILE.footnote, style, body });
}

/* ------------------------------------------------------------------ */
/* Build                                                               */
/* ------------------------------------------------------------------ */

async function main() {
  await rm(OUT, { recursive: true, force: true });
  const files = {};

  for (const [name, t] of Object.entries(THEMES)) {
    files[`header-${name}.svg`] = header(t);
    files[`stack-${name}.svg`] = stack(t);
    files[`footer-${name}.svg`] = footer(t);
    for (const p of PROJECTS) files[`cards/${p.slug}-${name}.svg`] = card(t, p);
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
