/* Draws the 36 dice pictures used by the "bend the roll" table, from the
   game's own glass die model, into one sheet: six colours down, one to six
   across.     node scripts/render-dice.mjs */
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';
import sharp from 'sharp';
import {createServer} from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
/* label colour, glass colour: the game's own six, in Tint order */
const COLOURS = [
  ['#bd4055', '#dd1737'], ['#3e62aa', '#164beb'], ['#3f8c68', '#139a39'],
  ['#cc8735', '#f2b21a'], ['#8056a5', '#9c40c9'], ['#379a99', '#49cad9'],
];
const CELL = 240;

/* The studio light washes the dye out a little; bring back the depth it has
   in the game. The outline (alpha) is left alone. */
async function deepen(png) {
  const {data, info} = await sharp(png).resize(CELL).ensureAlpha().raw().toBuffer({resolveWithObject: true});
  for (let i = 0; i < data.length; i += 4) {
    const y = Math.floor(i / 4 / CELL) / CELL;
    const shade = 1 - 0.3 * Math.max(0, (y - 0.48) / 0.3);        // the front face falls into shadow
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    const grey = 0.3 * r + 0.59 * g + 0.11 * b;
    const pip = Math.min(1, Math.max(0, (Math.min(r, g, b) - 195) / 40));   // leave the white alone
    for (let c = 0; c < 3; c++) {
      const v = (grey + (data[i + c] - grey) * 1.45) * 1.08 - 34;
      data[i + c] = Math.max(0, Math.min(255, (v * (1 - pip) + data[i + c] * pip) * Math.min(1, shade)));
    }
  }
  return sharp(data, {raw: info}).png().toBuffer();
}

const server = await createServer({root, configFile: false, logLevel: 'error', server: {port: 5199}});
await server.listen();
const browser = await chromium.launch({args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'], executablePath: process.env.CHROME_PATH || undefined});
try {
  const page = await browser.newPage();
  page.on('pageerror', e => console.error(e.message));
  await page.goto('http://localhost:5199/scripts/dice-sprites/index.html');
  await page.waitForFunction(() => window.ready, null, {timeout: 60000});
  const cells = [];
  for (const [row, [tint, dye]] of COLOURS.entries()) {
    for (let v = 1; v <= 6; v++) {
      const png = Buffer.from((await page.evaluate(a => window.draw(...a), [tint, dye, v])).split(',')[1], 'base64');
      cells.push({input: await deepen(png), left: (v - 1) * CELL, top: row * CELL});
    }
  }
  await sharp({create: {width: CELL * 6, height: CELL * 6, channels: 4, background: '#0000'}})
    .composite(cells).webp({quality: 84, alphaQuality: 90, effort: 6}).toFile(path.join(root, 'public/images/dice-sheet.webp'));
  console.log('Wrote public/images/dice-sheet.webp');
} finally {
  await browser.close();
  await server.close();
}
