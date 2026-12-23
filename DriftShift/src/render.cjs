// Usage: node render.cjs wide 1920 0 70. Use "short" for the vertical cut.
const fs = require('node:fs'),
  path = require('node:path');
const { chromium } = require('playwright');
const [mode = 'wide', size = '1280', arg = '0', end] = process.argv.slice(2);
const dir = 'build/' + mode + size;
fs.mkdirSync(dir, { recursive: true });
(async () => {
  const server = require('node:http').createServer((req, res) => {
    const f = path.resolve('.' + new URL(req.url, 'http://localhost/').pathname);
    if (!f.startsWith(__dirname + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) {
      res.writeHead(404);
      res.end();
      return;
    }
    res.setHeader(
      'content-type',
      { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.ttf': 'font/ttf' }[
        path.extname(f)
      ] || 'application/octet-stream',
    );
    fs.createReadStream(f).pipe(res);
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const browser = await chromium.launch({
    executablePath: process.env.CHROME || '/usr/bin/chromium',
    args: [
      '--enable-unsafe-swiftshader',
      '--use-gl=angle',
      '--use-angle=swiftshader',
      '--disable-dev-shm-usage',
      '--disable-background-timer-throttling',
    ],
  });
  try {
    const pg = await browser.newPage();
    let pageError;
    pg.on('pageerror', (e) => {
      pageError = e;
      console.error(e);
    });
    pg.on('console', (m) => {
      if (!m.text().includes('ReadPixels')) console.log(m.text());
    });
    await pg.goto(
      'http://127.0.0.1:' + server.address().port + '/index.html' + '?offline&size=' + size + '&mode=' + mode,
    );
    await pg.waitForFunction(() => window.take, {}, { timeout: 20000 });
    const seq = end !== undefined,
      fps = 24;
    let ts = seq
      ? Array.from({ length: Math.round((+end - +arg) * fps) }, (_, i) => (i + Math.round(+arg * fps)) / fps)
      : arg.split(',').map(Number);
    let n = 0,
      st = Date.now();
    for (let t of ts) {
      let out =
        dir + '/' + (seq ? String(Math.round(t * fps)).padStart(5, '0') : 'shot' + String(t)) + '.jpg';
      if (seq && fs.existsSync(out)) continue;
      const encoded = await pg.evaluate((t) => window.take(t), t);
      if (pageError) throw pageError;
      fs.writeFileSync(out, Buffer.from(encoded.split(',')[1], 'base64'));
      if (++n % 48 === 0)
        console.log(t.toFixed(2), n, 'frames', ((n * 1000) / (Date.now() - st)).toFixed(2), 'fps');
    }
    console.log(n, 'frames in', (Date.now() - st) / 1000, 'seconds');
  } finally {
    server.close();
    await browser.close();
  }
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
