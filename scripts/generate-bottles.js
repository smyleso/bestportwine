const fs = require('fs');
const path = require('path');

const winesDir = path.join(__dirname, '..', 'content', 'wines');
const outputDir = path.join(__dirname, '..', 'public', 'images', 'wines');

// Ensure output directory exists
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Category color schemes
const categoryStyles = {
  'tawny-port': {
    liquid: '#8B5E3C',
    liquidGrad: '#6B4226',
    bottle: '#2A1F1A',
    bottleHighlight: '#3D2E24',
    label: '#C5973B',
    labelBg: '#1A1410',
    capsule: '#C5973B',
    shape: 'classic',
  },
  'vintage-port': {
    liquid: '#4A0E0E',
    liquidGrad: '#2D0808',
    bottle: '#1A1210',
    bottleHighlight: '#2D1F1A',
    label: '#C5973B',
    labelBg: '#0D0A08',
    capsule: '#8B0000',
    shape: 'bordeaux',
  },
  'lbv-port': {
    liquid: '#5C1A1A',
    liquidGrad: '#3A1010',
    bottle: '#1E1412',
    bottleHighlight: '#302220',
    label: '#D4AD5A',
    labelBg: '#12100E',
    capsule: '#722F37',
    shape: 'bordeaux',
  },
  'ruby-port': {
    liquid: '#722F37',
    liquidGrad: '#4A1A20',
    bottle: '#1C1214',
    bottleHighlight: '#2E2024',
    label: '#C5973B',
    labelBg: '#100D0E',
    capsule: '#8B2252',
    shape: 'classic',
  },
  'colheita-port': {
    liquid: '#9B6B3D',
    liquidGrad: '#7A5230',
    bottle: '#261E16',
    bottleHighlight: '#3A2E22',
    label: '#C5973B',
    labelBg: '#161210',
    capsule: '#A67C2E',
    shape: 'classic',
  },
  'white-port': {
    liquid: '#C9B87A',
    liquidGrad: '#A89858',
    bottle: '#2A2820',
    bottleHighlight: '#3E3C30',
    label: '#C5973B',
    labelBg: '#181610',
    capsule: '#D4AD5A',
    shape: 'tall',
  },
  'rose-port': {
    liquid: '#C48B8B',
    liquidGrad: '#A06868',
    bottle: '#2A1E20',
    bottleHighlight: '#3E2E32',
    label: '#D4AD5A',
    labelBg: '#161012',
    capsule: '#C48B8B',
    shape: 'tall',
  },
  'crusted-port': {
    liquid: '#3D1A1A',
    liquidGrad: '#2A1010',
    bottle: '#1A1414',
    bottleHighlight: '#2C2222',
    label: '#C5973B',
    labelBg: '#0E0C0C',
    capsule: '#5C3030',
    shape: 'bordeaux',
  },
};

function getShortLabel(wine) {
  if (wine.subcategory) {
    if (wine.subcategory.includes('year')) return wine.subcategory.replace('-', ' ').toUpperCase();
    return wine.subcategory.toUpperCase();
  }
  if (wine.year) return wine.year.toString();
  const cat = wine.category.replace('-port', '').toUpperCase();
  return cat;
}

function generateBottleSVG(wine) {
  const style = categoryStyles[wine.category] || categoryStyles['ruby-port'];
  const shortLabel = getShortLabel(wine);
  const producerName = wine.producer.toUpperCase();

  // Escape XML special characters
  const esc = (str) => str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // Different bottle shapes
  let bottlePath, liquidPath, neckPath;

  if (style.shape === 'bordeaux') {
    // Bordeaux-style: straighter shoulders
    bottlePath = `M 128,45 C 128,35 132,30 135,25 L 135,12 C 135,8 165,8 165,12 L 165,25 C 168,30 172,35 172,45 L 175,50 L 178,60 L 178,340 C 178,355 122,355 122,340 L 122,60 L 125,50 Z`;
    liquidPath = `M 122,140 L 178,140 L 178,340 C 178,355 122,355 122,340 Z`;
    neckPath = `M 135,12 L 135,25 C 132,30 128,35 128,45 L 125,50 L 122,60 L 122,140 L 178,140 L 178,60 L 175,50 L 172,45 C 172,35 168,30 165,25 L 165,12`;
  } else if (style.shape === 'tall') {
    // Tall/slender for white and rosé
    bottlePath = `M 132,45 C 132,38 134,32 137,25 L 137,12 C 137,8 163,8 163,12 L 163,25 C 166,32 168,38 168,45 L 170,55 L 172,70 L 172,340 C 172,355 128,355 128,340 L 128,70 L 130,55 Z`;
    liquidPath = `M 128,150 L 172,150 L 172,340 C 172,355 128,355 128,340 Z`;
    neckPath = `M 137,12 L 137,25 C 134,32 132,38 132,45 L 130,55 L 128,70 L 128,150 L 172,150 L 172,70 L 170,55 L 168,45 C 168,38 166,32 163,25 L 163,12`;
  } else {
    // Classic port bottle: wider, sloped shoulders
    bottlePath = `M 130,50 C 128,40 133,32 136,25 L 136,12 C 136,8 164,8 164,12 L 164,25 C 167,32 172,40 170,50 L 176,65 L 180,80 L 180,340 C 180,358 120,358 120,340 L 120,80 L 124,65 Z`;
    liquidPath = `M 120,130 L 180,130 L 180,340 C 180,358 120,358 120,340 Z`;
    neckPath = `M 136,12 L 136,25 C 133,32 128,40 130,50 L 124,65 L 120,80 L 120,130 L 180,130 L 180,80 L 176,65 L 170,50 C 172,40 167,32 164,25 L 164,12`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="300" height="400">
  <defs>
    <!-- Background gradient -->
    <radialGradient id="bg_${wine.slug}" cx="50%" cy="40%" r="65%">
      <stop offset="0%" stop-color="#2A2222"/>
      <stop offset="100%" stop-color="#141010"/>
    </radialGradient>

    <!-- Bottle glass gradient -->
    <linearGradient id="glass_${wine.slug}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${style.bottle}" stop-opacity="0.95"/>
      <stop offset="35%" stop-color="${style.bottleHighlight}"/>
      <stop offset="50%" stop-color="${style.bottleHighlight}" stop-opacity="0.9"/>
      <stop offset="75%" stop-color="${style.bottle}"/>
      <stop offset="100%" stop-color="${style.bottle}" stop-opacity="0.95"/>
    </linearGradient>

    <!-- Liquid gradient -->
    <linearGradient id="liquid_${wine.slug}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${style.liquid}"/>
      <stop offset="50%" stop-color="${style.liquidGrad}"/>
      <stop offset="100%" stop-color="${style.liquid}" stop-opacity="0.8"/>
    </linearGradient>

    <!-- Glass reflection -->
    <linearGradient id="reflect_${wine.slug}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="transparent"/>
      <stop offset="30%" stop-color="rgba(255,255,255,0.06)"/>
      <stop offset="45%" stop-color="rgba(255,255,255,0.12)"/>
      <stop offset="55%" stop-color="rgba(255,255,255,0.06)"/>
      <stop offset="100%" stop-color="transparent"/>
    </linearGradient>

    <!-- Capsule gradient -->
    <linearGradient id="capsule_${wine.slug}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${style.capsule}" stop-opacity="0.7"/>
      <stop offset="40%" stop-color="${style.capsule}"/>
      <stop offset="60%" stop-color="${style.capsule}" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="${style.capsule}" stop-opacity="0.6"/>
    </linearGradient>

    <!-- Shadow filter -->
    <filter id="shadow_${wine.slug}" x="-20%" y="-5%" width="140%" height="115%">
      <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#000" flood-opacity="0.5"/>
    </filter>

    <!-- Glow -->
    <filter id="glow_${wine.slug}">
      <feGaussianBlur stdDeviation="2" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <!-- Background -->
  <rect width="300" height="400" fill="url(#bg_${wine.slug})" rx="12"/>

  <!-- Subtle ambient glow behind bottle -->
  <ellipse cx="150" cy="200" rx="70" ry="140" fill="${style.liquid}" opacity="0.04"/>

  <!-- Shadow on surface -->
  <ellipse cx="150" cy="365" rx="55" ry="8" fill="#000" opacity="0.4"/>

  <!-- Bottle body -->
  <g filter="url(#shadow_${wine.slug})">
    <!-- Main bottle shape -->
    <path d="${bottlePath}" fill="url(#glass_${wine.slug})"/>

    <!-- Liquid fill -->
    <path d="${liquidPath}" fill="url(#liquid_${wine.slug})" opacity="0.85"/>

    <!-- Empty portion (darker) -->
    <path d="${neckPath}" fill="${style.bottle}" opacity="0.3"/>

    <!-- Glass reflection -->
    <path d="${bottlePath}" fill="url(#reflect_${wine.slug})"/>

    <!-- Capsule/foil at top -->
    <rect x="133" y="4" width="34" height="18" rx="3" fill="url(#capsule_${wine.slug})"/>
    <line x1="133" y1="10" x2="167" y2="10" stroke="${style.capsule}" stroke-width="0.5" opacity="0.5"/>
    <line x1="133" y1="14" x2="167" y2="14" stroke="${style.capsule}" stroke-width="0.5" opacity="0.3"/>

    <!-- Label background -->
    <rect x="126" y="195" width="48" height="85" rx="2" fill="${style.labelBg}" stroke="${style.label}" stroke-width="0.8" opacity="0.95"/>

    <!-- Label inner border -->
    <rect x="129" y="198" width="42" height="79" rx="1" fill="none" stroke="${style.label}" stroke-width="0.3" opacity="0.5"/>

    <!-- Label decorative line top -->
    <line x1="132" y1="210" x2="168" y2="210" stroke="${style.label}" stroke-width="0.4" opacity="0.6"/>

    <!-- Producer name on label -->
    <text x="150" y="222" text-anchor="middle" font-family="Georgia, serif" font-size="6.5" font-weight="bold" fill="${style.label}" letter-spacing="0.8">${esc(producerName.length > 14 ? producerName.substring(0, 14) : producerName)}</text>

    <!-- Decorative diamond -->
    <polygon points="150,230 153,233 150,236 147,233" fill="${style.label}" opacity="0.5"/>

    <!-- Wine type / age -->
    <text x="150" y="248" text-anchor="middle" font-family="Georgia, serif" font-size="8" font-weight="bold" fill="${style.label}" opacity="0.9">${esc(shortLabel.length > 12 ? shortLabel.substring(0, 12) : shortLabel)}</text>

    <!-- Sub label -->
    <text x="150" y="260" text-anchor="middle" font-family="Georgia, serif" font-size="5" fill="${style.label}" opacity="0.5">PORT</text>

    <!-- Label decorative line bottom -->
    <line x1="132" y1="268" x2="168" y2="268" stroke="${style.label}" stroke-width="0.4" opacity="0.6"/>

    <!-- Small crest/emblem -->
    <circle cx="150" cy="275" r="3" fill="none" stroke="${style.label}" stroke-width="0.5" opacity="0.4"/>
    <circle cx="150" cy="275" r="1.5" fill="${style.label}" opacity="0.3"/>

    <!-- Subtle highlight streak on bottle -->
    <line x1="160" y1="50" x2="162" y2="330" stroke="rgba(255,255,255,0.04)" stroke-width="3"/>
  </g>

  <!-- Rating badge -->
  <g filter="url(#glow_${wine.slug})">
    <circle cx="245" cy="45" r="22" fill="#C5973B"/>
    <circle cx="245" cy="45" r="19" fill="none" stroke="#1A1A1A" stroke-width="1.5"/>
    <text x="245" y="43" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-weight="bold" fill="#1A1A1A">${wine.rating}</text>
    <text x="245" y="54" text-anchor="middle" font-family="Arial, sans-serif" font-size="6" fill="#1A1A1A" opacity="0.7">/100</text>
  </g>
</svg>`;
}

// Generate all bottles
const files = fs.readdirSync(winesDir).filter(f => f.endsWith('.json'));
let count = 0;

files.forEach(file => {
  const wine = JSON.parse(fs.readFileSync(path.join(winesDir, file), 'utf8'));
  const svg = generateBottleSVG(wine);
  const outputPath = path.join(outputDir, `${wine.slug}.svg`);
  fs.writeFileSync(outputPath, svg);
  count++;
});

console.log(`Generated ${count} bottle SVGs in ${outputDir}`);
