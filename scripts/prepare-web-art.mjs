/* Turns the art in raw-captures/web-art (full-size pictures from the game,
   kept out of the repository) into web-sized files in public/images.

     npm run art          (WEB_ART_DIR=... to read from another folder) */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.resolve(process.env.WEB_ART_DIR || path.join(root, 'raw-captures/web-art'));
const img = path.join(root, 'public/images');
const from = n => path.join(src, n);
const to = n => path.join(img, n);
let written = 0;

async function webp(file, name, widths, {quality = 80, crop, trim} = {}) {
  let input = from(file);
  if (trim) input = await sharp(input).trim({threshold: 8}).toBuffer();
  for (const w of widths) {
    let s = sharp(input);
    if (crop) s = s.extract(crop);
    await s.resize({width: w}).webp({quality, alphaQuality: 92, effort: 6}).toFile(to(`${name}-${w}.webp`));
    written++;
  }
}

/* The parlour: whole for wide screens, and an upright cut for phones */
await webp('menu.webp', 'room', [1280, 1920, 2880], {quality: 76});
await webp('menu.webp', 'room-tall', [780, 1170], {quality: 76, crop: {left: 1500, top: 420, width: 2160, height: 2160}});

/* The table: leather, and one felt panel with its bronze cord, used as a
   nine-slice frame */
/* a bare patch of leather, mirrored both ways so it repeats without a seam */
const patch = await sharp(from('board.png')).extract({left: 1250, top: 1650, width: 320, height: 340}).toBuffer();
await sharp({create: {width: 640, height: 680, channels: 3, background: '#000'}}).composite([
  {input: patch, left: 0, top: 0}, {input: await sharp(patch).flop().toBuffer(), left: 320, top: 0},
  {input: await sharp(patch).flip().toBuffer(), left: 0, top: 340}, {input: await sharp(patch).flip().flop().toBuffer(), left: 320, top: 340},
]).webp({quality: 74, effort: 6}).toFile(to('leather.webp'));
written++;
/* the lower edge of the panel holds the three buttons, so the frame is its
   upper half, mirrored */
const half = await sharp(from('board.png')).extract({left: 832, top: 296, width: 2172, height: 460}).resize({width: 1086}).toBuffer();
const halfH = (await sharp(half).metadata()).height;
await sharp({create: {width: 1086, height: halfH * 2, channels: 3, background: '#000'}})
  .composite([{input: half, left: 0, top: 0}, {input: await sharp(half).flip().toBuffer(), left: 0, top: halfH}])
  .webp({quality: 84, effort: 6}).toFile(to('felt-frame.webp'));
written++;

/* The cast */
await webp('morrow-point.webp', 'morrow-point', [420, 820], {quality: 84});
await webp('morrow-approve.webp', 'morrow-bow', [420, 820], {quality: 84});
await webp('tally.png', 'tally-new', [240, 480], {quality: 84, trim: true});
await webp('trade.png', 'morrow-seated', [920], {quality: 84, crop: {left: 440, top: 0, width: 920, height: 600}});
await webp('companions.png', 'ambrose', [540], {quality: 84, crop: {left: 690, top: 190, width: 540, height: 520}});

/* The companions' portraits, side by side in one strip */
const seats = [388, 489, 577, 665, 753, 841, 929, 1017, 1105, 1193, 1281, 1369];
const faces = await Promise.all(seats.map(async (x, i) => {
  const r = i === 0 ? 46 : 37;
  return {input: await sharp(from('companions.png')).extract({left: x - r, top: 956 - r, width: r * 2, height: r * 2}).resize(96).toBuffer(), left: i * 96, top: 0};
}));
await sharp({create: {width: 96 * seats.length, height: 96, channels: 3, background: '#0a1226'}}).composite(faces).webp({quality: 86, effort: 6}).toFile(to('companion-faces.webp'));
written++;

/* A length of bronze cord, for the seams between sections */
const cord = await sharp(to('felt-frame.webp')).extract({left: 240, top: 0, width: 300, height: 12}).toBuffer();
await sharp({create: {width: 600, height: 12, channels: 3, background: '#000'}})
  .composite([{input: cord, left: 0, top: 0}, {input: await sharp(cord).flop().toBuffer(), left: 300, top: 0}]).webp({quality: 86}).toFile(to('cord.webp'));
written++;

/* Logo */
for (const w of [520, 900]) await webp('logo.png', 'logo', [w], {quality: 88});

/* Cards: rounded corners cut clean, so they sit on any background */
for (const n of ['velvet-glove', 'rainbow-thread', 'monochrome-moth', 'lucky-cup', 'hush-bell', 'hourglass']) {
  const {width, height} = await sharp(from(n + '.png')).metadata();
  const mask = Buffer.from(`<svg width="${width}" height="${height}"><rect x="3" y="3" width="${width - 6}" height="${height - 6}" rx="46" fill="#fff"/></svg>`);
  const cut = await sharp(from(n + '.png')).ensureAlpha().composite([{input: mask, blend: 'dest-in'}]).png().toBuffer();
  for (const w of [280, 560]) await sharp(cut).resize({width: w}).webp({quality: 82, alphaQuality: 92, effort: 6}).toFile(to(`card-${n}-${w}.webp`));
  written += 2;
}
await webp('starter-pack.png', 'pack', [330], {quality: 88, crop: {left: 584, top: 302, width: 330, height: 444}});

/* Screenshots. The pack screen loses its bottom strip, a counter. */
const shots = {
  table: ['table.png'], bend: ['dice-selected.png'], scoring: ['scoring.png'], late: ['late-reading.png'],
  cards: ['pack-open.png', {left: 0, top: 0, width: 1688, height: 950}],
  cabinet: ['cabinet.png'], trade: ['trade.png'], companions: ['companions.png'], ledger: ['ledger.png'],
};
for (const [n, [file, crop]] of Object.entries(shots)) await webp(file, 'screen-' + n, [640, 1280, 1920], {quality: 80, crop});

/* The score count, close up */
await webp('score-summary.png', 'payoff', [640, 1060], {quality: 84, crop: {left: 430, top: 225, width: 1060, height: 600}});

/* The picture shown when the page is shared */
const og = {width: 1200, height: 630};
const logo = await sharp(from('logo.png')).resize({width: 560}).toBuffer();
await sharp(from('menu.webp')).resize({width: 1200}).extract({left: 0, top: 120, ...og})
  .composite([{input: logo, left: 100, top: 130}]).jpeg({quality: 86, mozjpeg: true}).toFile(path.join(root, 'public/og-image.jpg'));
written++;
console.log(`Wrote ${written} files into public/.`);
