import sharp from 'sharp';
import { mkdirSync } from 'fs';

mkdirSync('public/images/gallery', { recursive: true });

async function createPlaceholder(width, height, filename, hue) {
  const svg = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:hsl(${hue},15%,12%)" />
        <stop offset="50%" style="stop-color:hsl(${hue + 20},20%,18%)" />
        <stop offset="100%" style="stop-color:hsl(${hue + 40},15%,10%)" />
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="40%">
        <stop offset="0%" style="stop-color:hsl(42,60%,50%);stop-opacity:0.08" />
        <stop offset="100%" style="stop-color:transparent;stop-opacity:0" />
      </radialGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)" />
    <rect width="100%" height="100%" fill="url(#glow)" />
    <g opacity="0.15" transform="translate(${width/2 - 30}, ${height/2 - 30})">
      <path d="M8 14a6 6 0 0 1 6-6h.93a4 4 0 0 0 3.33-1.78l1.62-2.44A4 4 0 0 1 23.21 2h13.58a4 4 0 0 1 3.33 1.78l1.62 2.44A4 4 0 0 0 45.07 8H46a6 6 0 0 1 6 6v22a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6V14z" stroke="hsl(42,60%,50%)" stroke-width="1.5" fill="none"/>
      <circle cx="27" cy="26" r="9" stroke="hsl(42,60%,50%)" stroke-width="1.5" fill="none"/>
    </g>
    <text x="50%" y="${height/2 + 40}" text-anchor="middle" font-family="sans-serif" font-size="12" fill="hsl(42,40%,45%)" opacity="0.4">PHOTO ARTS &amp; FILMS</text>
  </svg>`;

  await sharp(Buffer.from(svg)).jpeg({ quality: 85 }).toFile(`public/images/${filename}`);
  console.log(`Created: ${filename}`);
}

const images = [
  { w: 1920, h: 1080, name: 'hero.jpg', hue: 220 },
  { w: 800, h: 1000, name: 'about.jpg', hue: 30 },
  { w: 1920, h: 800, name: 'cta-bg.jpg', hue: 200 },
  { w: 800, h: 600, name: 'gallery/photo1.jpg', hue: 0 },
  { w: 600, h: 450, name: 'gallery/photo2.jpg', hue: 30 },
  { w: 600, h: 450, name: 'gallery/photo3.jpg', hue: 60 },
  { w: 600, h: 450, name: 'gallery/photo4.jpg', hue: 180 },
  { w: 800, h: 400, name: 'gallery/photo5.jpg', hue: 270 },
  { w: 600, h: 450, name: 'gallery/photo6.jpg', hue: 320 },
  { w: 600, h: 450, name: 'gallery/photo7.jpg', hue: 150 },
  { w: 800, h: 400, name: 'gallery/photo8.jpg', hue: 210 },
];

for (const img of images) {
  await createPlaceholder(img.w, img.h, img.name, img.hue);
}

console.log('\nAll placeholders created! Replace with real photos in public/images/');
