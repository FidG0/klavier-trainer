/* Titelbilder der Lieder-Sammlung rechnen: node tests/titelbilder/malen.js <Ausgabeordner> [Name ...]     Ergebnis je Bild 640 x 480 webp */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const N = ['ode', 'entchen', 'jakob', 'weihnachtsmann', 'jingle', 'stille-nacht', 'tannenbaum', 'amazing', 'menuett', 'kanon', 'greensleeves', 'mondschein', 'gymnopedie', 'bergkoenig', 'fuer-elise'];
(async () => {
  const [, , ziel, ...nur] = process.argv, src = fs.readFileSync(path.join(__dirname, 'szenen.glsl'), 'utf8'); fs.mkdirSync(ziel, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), pg = await b.newPage();
  for (const [i, n] of N.entries()) {
    if (nur.length && !nur.includes(n)) continue;
    const u = await pg.evaluate(([src, i, W, H]) => {
      const c = document.createElement('canvas'); c.width = W * 2; c.height = H * 2; const g = c.getContext('webgl2', { preserveDrawingBuffer: true });
      const sh = (t, s) => { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(x)); return x; };
      const p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0,1);}'));
      g.attachShader(p, sh(g.FRAGMENT_SHADER, src.replace('uniform int S;', 'const int S=' + i + ';'))); g.linkProgram(p); g.useProgram(p); g.viewport(0, 0, W * 2, H * 2);
      g.uniform2f(g.getUniformLocation(p, 'R'), W * 2, H * 2); g.drawArrays(g.TRIANGLES, 0, 3); g.finish();
      const d = document.createElement('canvas'); d.width = W; d.height = H; const x = d.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, W, H); return d.toDataURL('image/webp', 0.86);
    }, [src, i, 640, 480]);
    const f = path.join(ziel, n + '.webp'); fs.writeFileSync(f, Buffer.from(u.split(',')[1], 'base64')); console.log(n, Math.round(fs.statSync(f).size / 1024) + ' KB');
  }
  await b.close();
})().catch(e => { console.error(String(e).slice(0, 900)); process.exit(1); });
