// Escáner de tickets y facturas — compartido por la web y la app.
// 1) Cámara o galería · 2) detección de bordes con esquinas ajustables, enderezado y contraste · 3) lectura con IA.
// La página define window.PB_SCAN = { api, getToken: async () => token|null, open: datos => abre el formulario relleno }
// El último resultado queda en window.pbLastScan (para guardar las líneas con el gasto).
(() => {
  if (window.pbScan) return;
  const L = (document.documentElement.lang || 'es').slice(0, 2), I = { es: 0, en: 1, bg: 2 }[L] ?? 0;
  const TX = {
    camera: ['📷 Hacer foto', '📷 Take photo', '📷 Направи снимка'],
    gallery: ['🖼️ Elegir de la galería', '🖼️ Choose from gallery', '🖼️ Избери от галерията'],
    cancel: ['Cancelar', 'Cancel', 'Отказ'],
    adjust: ['Ajusta las esquinas al borde del ticket', 'Drag the corners to the edges of the receipt', 'Нагласи ъглите по ръба на бележката'],
    retake: ['Repetir', 'Retake', 'Отново'], whole: ['Toda la foto', 'Whole photo', 'Цялата снимка'], go: ['Escanear ✓', 'Scan ✓', 'Сканирай ✓'],
    reading: ['Leyendo el ticket…', 'Reading the receipt…', 'Чета касовата бележка…'],
    check: ['Revisa los datos antes de guardar.', 'Check the details before saving.', 'Провери данните преди да запазиш.'],
    sum: ['Ojo: las líneas suman {s} y el total leído es {t}. Comprueba el importe.', 'Note: the lines add up to {s} and the total read is {t}. Check the amount.', 'Внимание: редовете са {s}, а прочетената сума е {t}. Провери сумата.'],
    sumok: ['Las {n} líneas suman exactamente el total ✓', 'The {n} lines add up exactly to the total ✓', '{n} реда дават точно общата сума ✓'],
    date: ['No se leía la fecha: he puesto la de hoy.', 'The date was not readable: I used today.', 'Датата не се чете: сложих днешната.'],
    cur: ['El ticket está en {m}: pon el importe en euros.', 'The receipt is in {m}: enter the amount in euros.', 'Бележката е в {m}: въведи сумата в евро.'],
    lines: ['Ver las {n} líneas del ticket', 'See the {n} receipt lines', 'Виж {n} реда от бележката'],
    bad: ['No he podido leer el ticket. Prueba con más luz y con el ticket entero en la foto.', 'I could not read the receipt. Try with more light and the whole receipt in the photo.', 'Не успях да прочета бележката. Опитай с повече светлина и цялата бележка в снимката.'],
    nokey: ['El escáner no está activado (falta la clave de la IA en el servidor).', 'The scanner is not enabled (the AI key is missing on the server).', 'Скенерът не е активиран (липсва ключът за ИИ на сървъра).'],
    busy: ['La IA gratuita está saturada. Inténtalo en unos minutos.', 'The free AI is busy. Try again in a few minutes.', 'Безплатният ИИ е претоварен. Опитай след малко.'],
    limit: ['Has llegado al límite de usos de IA de hoy.', 'You have reached today\'s AI limit.', 'Достигна дневния лимит за ИИ.'],
    err: ['No se pudo leer el ticket. Inténtalo de nuevo.', 'Could not read the receipt. Try again.', 'Неуспешно четене. Опитай отново.'],
    tk_total: ['TOTAL', 'TOTAL', 'ОБЩО'], tk_disc: ['Descuentos', 'Discounts', 'Отстъпки'], tk_items: ['{n} artículos', '{n} items', '{n} артикула'], tk_item1: ['1 artículo', '1 item', '1 артикул'],
    tk_pay: ['Pago', 'Payment', 'Плащане'], tk_thanks: ['Ticket electrónico · Personal Balance', 'E-receipt · Personal Balance', 'Електронна бележка · Personal Balance'],
    tk_close: ['Cerrar', 'Close', 'Затвори'], tk_cat: ['Categoría', 'Category', 'Категория'],
    tk_split: ['Dividido', 'Split', 'Разделено'], tk_part: ['Tu parte proporcional', 'Your proportional share', 'Твоят пропорционален дял'], tk_mine: ['Tu parte', 'Your share', 'Твоят дял'],
    tk_of: ['Parte de {n}', '{n}\'s share', 'Дял на {n}'], tk_rest: ['Los demás ({n})', 'The others ({n})', 'Останалите ({n})'], tk_each: ['{v} cada uno', '{v} each', '{v} всеки'],
    queued: ['Sin conexión: guardé la foto, la leeré cuando vuelva el internet.', 'Offline: I saved the photo, I\'ll read it when the internet is back.', 'Без връзка: запазих снимката, ще я прочета при интернет.'],
  };
  const t = (k, p) => { let s = TX[k][I]; for (const a in (p || {})) s = s.replace('{' + a + '}', p[a]); return s };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const eur = v => new Intl.NumberFormat({ es: 'es-ES', en: 'en-GB', bg: 'bg-BG' }[L] || 'es-ES', { style: 'currency', currency: window.PB_CUR || 'EUR', currencyDisplay: 'narrowSymbol' }).format(v);

  const css = document.createElement('style');
  css.textContent = `.pbs-ov{position:fixed;inset:0;z-index:70;background:rgba(0,0,0,.6);display:grid;place-items:center;backdrop-filter:blur(4px)}
  .pbs-box{background:var(--card,#161616);color:var(--text,#fff);border:1px solid var(--chip,#262626);border-radius:20px;padding:22px 26px;text-align:center;max-width:320px;font:15px/1.4 Inter,system-ui,sans-serif}
  .pbs-sheet{position:fixed;left:0;right:0;bottom:0;z-index:70;background:var(--card,#161616);border-radius:22px 22px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom,0px));display:grid;gap:10px;box-shadow:0 -10px 40px rgba(0,0,0,.5)}
  .pbs-sheet button,.pbs-bar button{border:0;border-radius:999px;padding:14px 18px;font:600 16px Inter,system-ui,sans-serif;cursor:pointer;background:var(--chip,#262626);color:var(--text,#fff)}
  .pbs-sheet button.main,.pbs-bar button.main{background:var(--text,#fff);color:var(--bg,#000)}
  .pbs-spin{width:34px;height:34px;margin:0 auto 12px;border-radius:50%;border:3px solid var(--chip,#333);border-top-color:var(--accent,#5ad37a);animation:pbs 0.8s linear infinite}
  @keyframes pbs{to{transform:rotate(360deg)}}
  .pbs-crop{position:fixed;inset:0;z-index:71;background:#000;display:flex;flex-direction:column;padding-top:env(safe-area-inset-top,0px)}
  .pbs-crop p{color:#fff;text-align:center;margin:10px 16px;font:500 14px Inter,system-ui,sans-serif}
  .pbs-stage{flex:1;position:relative;touch-action:none;overflow:hidden}
  .pbs-stage canvas{position:absolute;inset:0;width:100%;height:100%}
  .pbs-bar{display:flex;gap:8px;justify-content:center;padding:12px 12px calc(12px + env(safe-area-inset-bottom,0px))}
  .pbs-note{border-radius:12px;padding:10px 12px;margin:0 0 12px;font-size:13px;background:var(--accent-soft,rgba(90,211,122,.14));color:var(--text,#fff)}
  .pbs-note .w{color:var(--warn,#f5a524);display:block;margin-top:4px}.pbs-note .ok{color:var(--ok,#5ad37a);display:block;margin-top:4px}
  .pbs-note details{margin-top:6px}.pbs-note summary{color:var(--muted,#8e8e93);font-weight:500;font-size:13px}
  .pbs-note table{width:100%;margin-top:6px;font-size:12px}.pbs-note td{padding:3px 0;border-bottom:1px solid var(--line,#262626)}
  .pbt-s{margin:10px auto;width:min(320px,100%);filter:drop-shadow(0 6px 16px rgba(0,0,0,.35))}
  .pbt{--zz:conic-gradient(from 135deg at top,#0000,#000 1deg 89deg,#0000 90deg) top/12px 51% repeat-x,conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) bottom/12px 51% repeat-x;
    -webkit-mask:var(--zz);mask:var(--zz);background:#fbfaf5;color:#1d1d1d;font:13px/1.45 "DM Mono",ui-monospace,"SF Mono",Menlo,Consolas,monospace;padding:26px 18px;white-space:normal}
  .pbt .c{text-align:center}.pbt .m{font:800 18px/1.2 Inter,system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase;margin-bottom:4px}
  .pbt .s{color:#666;font-size:11.5px}.pbt hr{border:0;border-top:1.5px dashed #b9b6ac;margin:10px 0}
  .pbt .r{display:flex;gap:8px;align-items:baseline}.pbt .r span:first-child{flex:1;min-width:0;overflow-wrap:anywhere}.pbt .r span:last-child{white-space:nowrap}
  .pbt .q{color:#777;font-size:11.5px;margin:-2px 0 2px 10px}.pbt .neg{color:#1f7a4d}
  .pbt .tot{font-weight:700;font-size:20px;margin-top:2px}.pbt .part{font:700 calc(min(20px,8vw - 10.6px)*var(--k,1))/1.45 Inter,system-ui,sans-serif;letter-spacing:-.03em;gap:6px;color:#1d1d1d}
  .pbt .stamp{text-align:center;margin:1.2em 0 1.15em;font-size:min(31px,7.9vw)}.pbt .stamp span{display:inline-block;border:.1em solid #b5605a;color:#b5605a;border-radius:.4em;padding:.24em .4em .04em;font-weight:700;line-height:1.1;letter-spacing:.05em;text-transform:uppercase;white-space:nowrap;transform:rotate(-18deg)}
  .pbt .bc{display:block;margin:12px auto 4px;height:34px;width:70%}
  .pbt-wrap{max-height:56vh;overflow:auto;padding:6px 2px 14px;margin:0 -6px}
  .pbt-row>td{padding:0!important;border-bottom:0!important}.pbt-slide{height:0;overflow:hidden;transition:height .38s cubic-bezier(.2,.8,.2,1)}
  .pbt-slide-in{padding:4px 0 16px;transform:translateY(-24px);opacity:0;transition:transform .38s cubic-bezier(.2,.8,.2,1),opacity .3s}
  .pbt-slide.open .pbt-slide-in{transform:none;opacity:1}
  tr.pbt-on>td{background:color-mix(in srgb,var(--text,#fff) 6%,transparent)}
  tr[data-mid]{cursor:pointer}
  .pbt-modal{position:fixed;inset:0;z-index:72;background:rgba(0,0,0,.7);backdrop-filter:blur(4px);overflow:auto;padding:max(24px,env(safe-area-inset-top,0px)) 16px 24px;display:flex;flex-direction:column;align-items:center}
  .pbt-modal button{margin-top:18px;border:0;border-radius:999px;padding:12px 22px;font:700 15px Inter,system-ui,sans-serif;background:#fff;color:#000;cursor:pointer}`;
  document.head.appendChild(css);

  const overlay = html => { const o = document.createElement('div'); o.className = 'pbs-ov'; o.innerHTML = `<div class="pbs-box">${html}</div>`; document.body.appendChild(o); return o };
  const toast = msg => { const o = overlay(esc(msg) + '<div style="margin-top:14px"><button class="btn" type="button">OK</button></div>'); o.querySelector('button').onclick = () => o.remove() };

  // ---------- 1. Cámara o galería ----------
  const chooser = () => new Promise(res => {
    const sh = document.createElement('div'); sh.className = 'pbs-sheet';
    sh.innerHTML = `<button class="main" data-k="cam">${t('camera')}</button><button data-k="gal">${t('gallery')}</button><button data-k="no">${t('cancel')}</button>`;
    const bg = document.createElement('div'); bg.className = 'pbs-ov'; bg.style.background = 'rgba(0,0,0,.45)';
    document.body.append(bg, sh);
    const done = v => { sh.remove(); bg.remove(); res(v) };
    bg.onclick = () => done(null);
    sh.onclick = e => { const b = e.target.closest('button'); if (b) done(b.dataset.k === 'no' ? null : b.dataset.k) };
  });
  const pick = camera => new Promise(res => {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*'; if (camera) inp.setAttribute('capture', 'environment');
    inp.style.display = 'none'; inp.onchange = () => { res(inp.files[0] || null); inp.remove() };
    document.body.appendChild(inp); inp.click();
  });
  const loadImg = file => new Promise((ok, ko) => { const u = URL.createObjectURL(file), i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = u });

  // ---------- 2. Detección de bordes ----------
  function detect(img) {
    const k = 360 / Math.max(img.naturalWidth, img.naturalHeight), w = Math.max(8, Math.round(img.naturalWidth * k)), h = Math.max(8, Math.round(img.naturalHeight * k));
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, w, h);
    const d = x.getImageData(0, 0, w, h).data, g = new Float32Array(w * h), hist = new Array(256).fill(0);
    for (let i = 0; i < w * h; i++) { const v = 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]; g[i] = v; hist[v | 0]++ }
    // Umbral de Otsu: el papel es la zona clara
    let sum = 0, sumB = 0, wB = 0, best = 0, th = 128; for (let i = 0; i < 256; i++) sum += i * hist[i];
    for (let i = 0; i < 256; i++) { wB += hist[i]; if (!wB) continue; const wF = w * h - wB; if (!wF) break; sumB += i * hist[i]; const mB = sumB / wB, mF = (sum - sumB) / wF, v = wB * wF * (mB - mF) ** 2; if (v > best) { best = v; th = i } }
    const lab = new Int32Array(w * h).fill(-1); let bestLab = -1, bestN = 0, n = 0; const stack = [];
    for (let s = 0; s < w * h; s++) {
      if (lab[s] !== -1 || g[s] <= th) continue; let cnt = 0; stack.push(s); lab[s] = n;
      while (stack.length) { const p = stack.pop(); cnt++; const px = p % w, py = (p / w) | 0;
        for (const q of [px > 0 ? p - 1 : -1, px < w - 1 ? p + 1 : -1, py > 0 ? p - w : -1, py < h - 1 ? p + w : -1]) if (q >= 0 && lab[q] === -1 && g[q] > th) { lab[q] = n; stack.push(q) } }
      if (cnt > bestN) { bestN = cnt; bestLab = n } n++;
    }
    const W = img.naturalWidth, H = img.naturalHeight, inset = [[.05, .05], [.95, .05], [.95, .95], [.05, .95]].map(([a, b]) => [a * W, b * H]);
    if (bestN < w * h * 0.06 || bestN > w * h * 0.97) return inset;
    let tl = [0, 0, 1e9], tr = [0, 0, -1e9], br = [0, 0, -1e9], bl = [0, 0, 1e9];
    for (let p = 0; p < w * h; p++) if (lab[p] === bestLab) { const px = p % w, py = (p / w) | 0;
      if (px + py < tl[2]) tl = [px, py, px + py]; if (px + py > br[2]) br = [px, py, px + py];
      if (px - py > tr[2]) tr = [px, py, px - py]; if (px - py < bl[2]) bl = [px, py, px - py] }
    return [tl, tr, br, bl].map(([a, b]) => [a / k, b / k]);
  }

  // ---------- Editor de esquinas ----------
  function cropUI(img) {
    return new Promise(res => {
      const ui = document.createElement('div'); ui.className = 'pbs-crop';
      ui.innerHTML = `<p>${t('adjust')}</p><div class="pbs-stage"><canvas></canvas></div><div class="pbs-bar"><button data-k="retake">${t('retake')}</button><button data-k="whole">${t('whole')}</button><button class="main" data-k="go">${t('go')}</button></div>`;
      document.body.appendChild(ui);
      const stage = ui.querySelector('.pbs-stage'), cv = ui.querySelector('canvas'), cx = cv.getContext('2d');
      let pts = detect(img), sc = 1, ox = 0, oy = 0, drag = -1;
      const W = img.naturalWidth, H = img.naturalHeight;
      function layout() { const r = stage.getBoundingClientRect(), dpr = window.devicePixelRatio || 1; cv.width = r.width * dpr; cv.height = r.height * dpr;
        sc = Math.min((r.width - 40) / W, (r.height - 40) / H); ox = (r.width - W * sc) / 2; oy = (r.height - H * sc) / 2; cx.setTransform(dpr, 0, 0, dpr, 0, 0); draw() }
      const toS = ([x, y]) => [ox + x * sc, oy + y * sc];
      function draw() { const r = stage.getBoundingClientRect(); cx.clearRect(0, 0, r.width, r.height); cx.drawImage(img, ox, oy, W * sc, H * sc);
        const s = pts.map(toS); cx.fillStyle = 'rgba(0,0,0,.5)'; cx.beginPath(); cx.rect(0, 0, r.width, r.height); cx.moveTo(...s[0]); for (let i = 3; i >= 0; i--) cx.lineTo(...s[i]); cx.closePath(); cx.fill('evenodd');
        cx.strokeStyle = '#5ad37a'; cx.lineWidth = 2.5; cx.beginPath(); cx.moveTo(...s[0]); s.slice(1).forEach(p => cx.lineTo(...p)); cx.closePath(); cx.stroke();
        s.forEach(([a, b]) => { cx.beginPath(); cx.arc(a, b, 13, 0, 7); cx.fillStyle = 'rgba(90,211,122,.35)'; cx.fill(); cx.lineWidth = 3; cx.strokeStyle = '#fff'; cx.stroke() }) }
      const pos = e => { const r = stage.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] };
      stage.addEventListener('pointerdown', e => { const [a, b] = pos(e); let m = 1e9; pts.forEach((p, i) => { const [x, y] = toS(p), d = Math.hypot(x - a, y - b); if (d < m) { m = d; drag = i } }); if (m > 60) drag = -1; else stage.setPointerCapture(e.pointerId) });
      stage.addEventListener('pointermove', e => { if (drag < 0) return; const [a, b] = pos(e); pts[drag] = [Math.min(W, Math.max(0, (a - ox) / sc)), Math.min(H, Math.max(0, (b - oy) / sc))]; draw() });
      stage.addEventListener('pointerup', () => drag = -1);
      ui.querySelector('.pbs-bar').onclick = e => { const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.k === 'whole') { pts = [[0, 0], [W, 0], [W, H], [0, H]]; draw(); return }
        removeEventListener('resize', layout); ui.remove(); res(b.dataset.k === 'go' ? pts : null) };
      addEventListener('resize', layout); requestAnimationFrame(layout);
    });
  }

  // ---------- Enderezar (perspectiva) y mejorar contraste ----------
  function homography(src, dst) { // matriz que lleva dst -> src
    const A = [], B = [];
    for (let i = 0; i < 4; i++) { const [x, y] = dst[i], [u, v] = src[i];
      A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); B.push(u); A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); B.push(v) }
    for (let c = 0; c < 8; c++) { let p = c; for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
      [A[c], A[p]] = [A[p], A[c]]; [B[c], B[p]] = [B[p], B[c]];
      for (let r = 0; r < 8; r++) if (r !== c) { const f = A[r][c] / A[c][c]; for (let k = c; k < 8; k++) A[r][k] -= f * A[c][k]; B[r] -= f * B[c] } }
    return B.map((b, i) => b / A[i][i]).concat(1);
  }
  function warp(img, q) {
    const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
    let ow = Math.max(dist(q[0], q[1]), dist(q[3], q[2])), oh = Math.max(dist(q[0], q[3]), dist(q[1], q[2]));
    const k = Math.min(1, 2000 / Math.max(ow, oh)); ow = Math.max(50, Math.round(ow * k)); oh = Math.max(50, Math.round(oh * k));
    const sc = document.createElement('canvas'); sc.width = img.naturalWidth; sc.height = img.naturalHeight; const sx = sc.getContext('2d', { willReadFrequently: true }); sx.drawImage(img, 0, 0);
    const sd = sx.getImageData(0, 0, sc.width, sc.height).data, SW = sc.width, SH = sc.height;
    const m = homography(q, [[0, 0], [ow, 0], [ow, oh], [0, oh]]);
    const out = document.createElement('canvas'); out.width = ow; out.height = oh; const ox = out.getContext('2d'), od = ox.createImageData(ow, oh), o = od.data;
    const gray = new Uint8ClampedArray(ow * oh), hist = new Array(256).fill(0);
    for (let y = 0; y < oh; y++) for (let x = 0; x < ow; x++) {
      const z = m[6] * x + m[7] * y + m[8], u = Math.min(SW - 1, Math.max(0, Math.round((m[0] * x + m[1] * y + m[2]) / z))), v = Math.min(SH - 1, Math.max(0, Math.round((m[3] * x + m[4] * y + m[5]) / z)));
      const s = (v * SW + u) * 4, gv = (0.299 * sd[s] + 0.587 * sd[s + 1] + 0.114 * sd[s + 2]) | 0; gray[y * ow + x] = gv; hist[gv]++ }
    let lo = 0, hi = 255, acc = 0; const N = ow * oh;
    for (let i = 0; i < 256; i++) { acc += hist[i]; if (acc > N * 0.02) { lo = i; break } } acc = 0;
    for (let i = 255; i >= 0; i--) { acc += hist[i]; if (acc > N * 0.02) { hi = i; break } }
    const span = Math.max(30, hi - lo);
    for (let i = 0; i < N; i++) { const v = Math.max(0, Math.min(255, (gray[i] - lo) * 255 / span)); o[i * 4] = o[i * 4 + 1] = o[i * 4 + 2] = v; o[i * 4 + 3] = 255 }
    ox.putImageData(od, 0, 0);
    return out.toDataURL('image/jpeg', 0.9);
  }

  // ---------- Ticket electrónico ----------
  const fdate = s => { if (!s) return ''; const [y, m, d] = String(s).split('-'); return d && m && y ? `${d}/${m}/${y}` : s };
  function barcode(seed) { let h = 0; for (const ch of String(seed || 'pb')) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    let x = 0, b = ''; for (let i = 0; i < 46; i++) { h = (h * 1103515245 + 12345) >>> 0; const w = 1 + (h >>> 29) % 3; if (i % 2 === 0) b += `<rect x="${x}" width="${w}" height="34"/>`; x += w } return `<svg class="bc" viewBox="0 0 ${x} 34" preserveAspectRatio="none" fill="#1d1d1d" aria-hidden="true">${b}</svg>` }
  // Lo que paga cada uno de los demás en un gasto dividido, al céntimo (los céntimos sueltos van a los primeros)
  window.pbReparto = d => { const k = Math.max(1, (d.div || 2) - 1), c = Math.max(0, Math.round((+d.total || 0) * 100) - Math.round((+d.importe || 0) * 100)), b = Math.floor(c / k); return Array.from({ length: k }, (_, i) => (b + (i < c % k ? 1 : 0)) / 100) };
  const partLabel = d => d.parteDe ? t('tk_of', { n: d.parteDe }) : t(d.propia ? 'tk_mine' : 'tk_part');
  window.pbTicketHTML = d => {
    const tk = d.ticket || d, lin = d.lineas || [], n2 = v => (+v).toLocaleString(L === 'en' ? 'en-GB' : L === 'bg' ? 'bg-BG' : 'es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const disc = lin.filter(x => x.importe < 0).reduce((a, x) => a + x.importe, 0), nItems = lin.filter(x => x.importe >= 0).length;
    let h = `<div class="pbt-s"><div class="pbt"><div class="c m">${esc(tk.comercio || d.concepto || '')}</div>`;
    if (tk.direccion) h += `<div class="c s">${esc(tk.direccion)}</div>`;
    if (tk.nif) h += `<div class="c s">NIF ${esc(tk.nif)}</div>`;
    h += `<hr><div class="r s"><span>${esc(fdate(d.fecha))}${tk.hora ? ' · ' + esc(tk.hora) : ''}</span><span>${tk.num_ticket ? 'Nº ' + esc(tk.num_ticket) : ''}</span></div><hr>`;
    for (const x of lin) {
      const q = +x.cant || 1;
      h += `<div class="r ${x.importe < 0 ? 'neg' : ''}"><span>${esc(x.desc)}</span><span>${n2(x.importe)}</span></div>`;
      if (q !== 1 && x.importe > 0) h += `<div class="q">${String(q).replace('.', L === 'en' ? '.' : ',')} × ${n2(x.importe / q)}</div>`;
    }
    if (lin.length) h += `<hr><div class="r s"><span>${esc(nItems === 1 ? t('tk_item1') : t('tk_items', { n: nItems }))}</span><span></span></div>`;
    if (disc < 0) h += `<div class="r s neg"><span>${esc(t('tk_disc'))}</span><span>${n2(disc)}</span></div>`;
    h += `<div class="r tot"><span>${esc(t('tk_total'))}</span><span>${eur(d.div && d.total != null ? d.total : d.importe)}</span></div>`;
    if (tk.forma_pago) h += `<div class="r s"><span>${esc(t('tk_pay'))}</span><span>${esc(tk.forma_pago)}</span></div>`;
    if (d.categoria) h += `<div class="r s"><span>${esc(t('tk_cat'))}</span><span>${esc(d.categoria)}</span></div>`;
    if (d.div) {
      h += `<hr><div class="stamp"><span>${esc(t('tk_split'))}<br>÷ ${d.div}</span></div>`;
      const lb = partLabel(d);
      h += `<div class="r tot part" style="--k:${Math.min(1, 28 / (lb + eur(d.importe)).length).toFixed(3)}"><span>${esc(lb)}</span><span>${eur(d.importe)}</span></div>`;
      if (d.propia && d.total != null && !d.origen) { const o = window.pbReparto(d), a = Math.min(...o), z = Math.max(...o), v = a === z ? eur(a) : eur(a) + ' – ' + eur(z);
        h += `<div class="r s"><span>${esc(t('tk_rest', { n: o.length }))}</span><span>${esc(o.length > 1 ? t('tk_each', { v }) : v)}</span></div>` }
    }
    h += `<hr>${barcode((tk.comercio || '') + d.fecha + d.importe)}<div class="c s">${esc(t('tk_thanks'))}</div></div></div>`;
    return h;
  };
  // Desplegar el ticket debajo de la fila pulsada (y recogerlo al volver a pulsar)
  const asTicket = d => (d.lineas && d.lineas.length) ? d : { ...d, lineas: [{ desc: d.concepto || d.categoria || '—', cant: 1, importe: +((d.div && d.total != null) ? d.total : d.importe) || 0 }], ticket: d.ticket || { comercio: d.concepto || d.categoria || '' } };
  // El mismo ticket dibujado como imagen, para mandárselo a otra persona. d.parteDe = nombre, d.importe = su parte, d.bizum = teléfono (opcional)
  window.pbTicketCanvas = d0 => {
    const d = asTicket(d0), tk = d.ticket || {}, lin = d.lineas || [], W = 320, M = 14, X = 18, R = W - X, IN = R - X;
    const mono = '"DM Mono",ui-monospace,"SF Mono",Menlo,Consolas,monospace', sans = 'Inter,system-ui,sans-serif', INK = '#1d1d1d', GR = '#666';
    const n2 = v => (+v).toLocaleString({ es: 'es-ES', en: 'en-GB', bg: 'bg-BG' }[L] || 'es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const cv = document.createElement('canvas'); let c = cv.getContext('2d');
    const wrap = (s, w) => { const out = []; let cur = ''; for (let p of String(s).split(/\s+/)) { const j = cur ? cur + ' ' + p : p; if (c.measureText(j).width <= w) { cur = j; continue } if (cur) out.push(cur); while (c.measureText(p).width > w && p.length > 1) { let k = p.length - 1; while (k > 1 && c.measureText(p.slice(0, k)).width > w) k--; out.push(p.slice(0, k)); p = p.slice(k) } cur = p } if (cur) out.push(cur); return out.length ? out : [''] };
    const paint = draw => { let y = 26;
      const font = (f, col) => { c.font = f; c.fillStyle = col };
      const mid = (s, f, col, lh) => { font(f, col); c.textAlign = 'center'; for (const l of wrap(s, IN)) { if (draw) c.fillText(l, W / 2, y + lh * .74); y += lh } };
      const row = (a, b, f, col, lh) => { font(f, col); const bw = b ? c.measureText(b).width : 0, ls = wrap(a, IN - (bw ? bw + 8 : 0)); if (draw) { c.textAlign = 'right'; if (b) c.fillText(b, R, y + lh * .74); c.textAlign = 'left'; ls.forEach((l, i) => c.fillText(l, X, y + lh * (i + .74))) } y += lh * ls.length };
      const hr = () => { y += 10; if (draw) { c.strokeStyle = '#b9b6ac'; c.lineWidth = 1.5; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(X, y); c.lineTo(R, y); c.stroke(); c.setLineDash([]) } y += 11 };
      const s = '11.5px ' + mono, b = '13px ' + mono;
      mid((tk.comercio || d.concepto || '').toUpperCase(), '800 18px ' + sans, INK, 22); y += 4;
      if (tk.direccion) mid(tk.direccion, s, GR, 17); if (tk.nif) mid('NIF ' + tk.nif, s, GR, 17);
      hr(); row(fdate(d.fecha) + (tk.hora ? ' · ' + tk.hora : ''), tk.num_ticket ? 'Nº ' + tk.num_ticket : '', s, GR, 17); hr();
      for (const x of lin) { const q = +x.cant || 1; row(x.desc, n2(x.importe), b, x.importe < 0 ? '#1f7a4d' : INK, 19); if (q !== 1 && x.importe > 0) row('  ' + String(q).replace('.', L === 'en' ? '.' : ',') + ' × ' + n2(x.importe / q), '', s, '#777', 17) }
      hr(); row(t('tk_total'), eur(d.total != null ? d.total : d.importe), '700 20px ' + mono, INK, 29); hr();
      // Sello
      const f = 31, w1 = t('tk_split').toUpperCase(), w2 = '÷ ' + d.div; font('700 ' + f + 'px ' + mono, '#b5605a'); let bw = c.measureText(w1).width + 28, k = Math.min(1, 205 / bw), bh = 86;
      const an = 18 * Math.PI / 180, hh = (bw * Math.sin(an) + bh * Math.cos(an)) * k; y += 2;
      if (draw) { c.save(); c.translate(W / 2, y + hh / 2); c.rotate(-an); c.scale(k, k); c.strokeStyle = '#b5605a'; c.lineWidth = 3; const x0 = -bw / 2, y0 = -bh / 2, r = 12; c.beginPath(); c.moveTo(x0 + r, y0); c.arcTo(x0 + bw, y0, x0 + bw, y0 + bh, r); c.arcTo(x0 + bw, y0 + bh, x0, y0 + bh, r); c.arcTo(x0, y0 + bh, x0, y0, r); c.arcTo(x0, y0, x0 + bw, y0, r); c.closePath(); c.stroke(); c.textAlign = 'center'; c.fillText(w1, 0, -7); c.fillText(w2, 0, 27); c.restore() }
      y += hh + 14;
      const lb = partLabel(d), v = eur(d.importe); let fs = 20; do { font('700 ' + fs + 'px ' + sans, INK); if (c.measureText(lb).width + c.measureText(v).width + 10 <= IN) break } while (--fs > 14); row(lb, v, c.font, INK, 27);
      if (d.bizum) { y += 2; row('Bizum', d.bizum, b, INK, 20) }
      // QR con el enlace para añadir la parte o descargar la app (d.qr = objeto de vendor/qrcode.js)
      if (d.qr) { hr(); const q = d.qr, n = q.getModuleCount(), sz = 156, m = sz / n, x0 = (W - sz) / 2; y += 4; if (draw) { c.fillStyle = '#fff'; c.fillRect(x0 - 12, y - 4, sz + 24, sz + 20); c.fillStyle = '#111'; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (q.isDark(i, j)) c.fillRect(x0 + j * m, y + 4 + i * m, m + .15, m + .15) } y += sz + 24; mid(d.qrTxt || '', '600 13px ' + sans, INK, 18) }
      hr(); mid(t('tk_thanks'), s, GR, 17); return y + 24 };
    const H = Math.ceil(paint(false)), S = Math.min(3, 10000 / (H + 2 * M)); cv.width = Math.round((W + 2 * M) * S); cv.height = Math.round((H + 2 * M) * S);
    c = cv.getContext('2d'); c.scale(S, S); c.fillStyle = '#dcd9d0'; c.fillRect(0, 0, W + 2 * M, H + 2 * M); c.translate(M, M);
    c.fillStyle = '#fbfaf5'; c.beginPath(); c.moveTo(0, 6); const st = W / 54; for (let i = 0; i < 54; i++) c.lineTo((i + 1) * st, i % 2 ? 6 : 0); for (let i = 54; i > 0; i--) c.lineTo(i * st, i % 2 ? H : H - 6); c.lineTo(0, H - 6); c.closePath(); c.fill();
    paint(true); return cv;
  };
  function collapse(tr) {
    const row = tr.nextElementSibling; if (!row || !row.classList.contains('pbt-row')) return;
    const sl = row.querySelector('.pbt-slide'); sl.style.height = sl.scrollHeight + 'px'; sl.offsetHeight;
    sl.classList.remove('open'); sl.style.height = '0px'; tr.classList.remove('pbt-on');
    sl.addEventListener('transitionend', () => row.remove(), { once: true }); setTimeout(() => row.remove(), 500);
  }
  window.pbToggleTicket = (tr, d, cols) => {
    if (!tr || !d) return;
    const open = tr.nextElementSibling && tr.nextElementSibling.classList.contains('pbt-row');
    tr.parentElement.querySelectorAll('tr.pbt-on').forEach(x => collapse(x));
    if (open) return;
    const row = document.createElement('tr'); row.className = 'pbt-row';
    row.innerHTML = `<td colspan="${cols || 5}"><div class="pbt-slide"><div class="pbt-slide-in">${window.pbTicketHTML(asTicket(d))}</div></div></td>`;
    tr.after(row); tr.classList.add('pbt-on');
    const sl = row.querySelector('.pbt-slide');
    requestAnimationFrame(() => { sl.classList.add('open'); sl.style.height = sl.firstElementChild.scrollHeight + 'px' });
    sl.addEventListener('transitionend', e => { if (e.propertyName === 'height' && sl.classList.contains('open')) { sl.style.height = 'auto'; const r = tr.getBoundingClientRect(); if (r.top < 70) scrollBy({ top: r.top - 90, behavior: 'smooth' }) } }, { once: true });
  };
  window.pbShowTicket = d => {
    const o = document.createElement('div'); o.className = 'pbt-modal'; o.innerHTML = window.pbTicketHTML(asTicket(d)) + `<button type="button">${esc(t('tk_close'))}</button>`;
    o.onclick = e => { if (e.target === o || e.target.tagName === 'BUTTON') o.remove() }; document.body.appendChild(o);
  };

  // ---------- 3. Resultado en el formulario ----------
  function note(d) {
    const f = document.getElementById('f-mov'); if (!f) return;
    f.querySelector('.pbs-note')?.remove();
    let h = `<b>${esc(t('check'))}</b>`;
    if (d.avisos.includes('suma')) h += `<span class="w">⚠️ ${esc(t('sum', { s: eur(d.suma_lineas), t: eur(d.importe) }))}</span>`;
    else if (d.lineas.length) h += `<span class="ok">${esc(t('sumok', { n: d.lineas.length }))}</span>`;
    if (d.avisos.includes('fecha')) h += `<span class="w">⚠️ ${esc(t('date'))}</span>`;
    if (d.avisos.includes('moneda')) h += `<span class="w">⚠️ ${esc(t('cur', { m: d.moneda }))}</span>`;
    h += `<div class="pbt-wrap">${window.pbTicketHTML(d)}</div>`;
    const n = document.createElement('div'); n.className = 'pbs-note'; n.innerHTML = h;
    f.querySelector('h3').after(n);
    f.closest('dialog')?.addEventListener('close', () => { n.remove(); setTimeout(() => { window.pbLastScan = null }, 0) }, { once: true });
  }

  window.pbScan = async () => {
    const C = window.PB_SCAN || {};
    for (;;) {
      const how = await chooser(); if (!how) return;
      const file = await pick(how === 'cam'); if (!file) return;
      let img; try { img = await loadImg(file) } catch (e) { return toast(t('err')) }
      const q = await cropUI(img); URL.revokeObjectURL(img.src);
      if (!q) continue; // Repetir
      const ov = overlay(`<div class="pbs-spin"></div>${esc(t('reading'))}`);
      try {
        const image = warp(img, q); window.__pbLastImage = image;
        if (!navigator.onLine && C.queue) { ov.remove(); const okq = await C.queue(image).catch(() => false); return toast(t(okq ? 'queued' : 'err')); }
        const tok = C.getToken ? await C.getToken() : null;
        const r = await fetch(C.api || '/api/scan', { method: 'POST', credentials: 'same-origin',
          headers: Object.assign({ 'Content-Type': 'application/json' }, tok ? { Authorization: 'Bearer ' + tok } : {}),
          body: JSON.stringify({ image, lang: L }) });
        const j = await r.json().catch(() => ({}));
        ov.remove();
        if (!r.ok || j.error) return toast(t({ unreadable: 'bad', no_key: 'nokey', busy: 'busy', limit: 'limit' }[j.error] || 'err') + (j.detail ? ' (' + j.detail + ')' : (!j.error ? ' (HTTP ' + r.status + ')' : '')));
        C.open && C.open(j); window.pbLastScan = j; note(j);
      } catch (e) { ov.remove(); if (C.queue) { const okq = await C.queue(window.__pbLastImage).catch(() => false); if (okq) return toast(t('queued')); } toast(t('err') + ' (' + ((e && e.message) || e) + ')') }
      return;
    }
  };
})();
