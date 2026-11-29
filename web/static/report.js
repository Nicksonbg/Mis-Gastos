/* Reportar un problema: mensaje de texto + captura OPCIONAL.
   En vez de capturar toda la pantalla (fallaba en móvil), el usuario TOCA las
   secciones (tarjetas) con el problema; se marcan con ✓ y, al confirmar, se
   genera UNA imagen solo con esas secciones (con las cifras tapadas) y sus
   nombres. Capturar cada tarjeta por separado es además más fiable.
   El difuminado tapa cada importe con una barra esmerilada redondeada y opaca. */
(function () {
  if (!window.PB_API_MSG) return;
  var L = (window.PB_LANG || "es").slice(0, 2);
  var TX = ({
    es: { btn: "Problema", title: "Reportar un problema", ph: "Cuéntanos qué ha pasado…", pick: "📸 Elegir secciones", reshot: "Cambiar selección", remove: "Quitar imagen", note: "Opcional: puedes señalar las secciones con el problema. Tapamos las cifras por tu seguridad.", pickHint: "Toca las secciones con el problema (toca otra vez para quitar).", done: "Hecho", pickNone: "No has elegido ninguna sección.", chosen: "Secciones elegidas:", building: "Preparando…", send: "Enviar", cancel: "Cancelar", sending: "Enviando…", ok: "¡Gracias! Lo hemos recibido.", err: "No se pudo enviar. Inténtalo de nuevo.", empty: "Escribe primero el problema.", nocap: "No se pudo preparar la imagen.", zoom: "Toca la imagen para verla a tamaño real." },
    en: { btn: "Problem", title: "Report a problem", ph: "Tell us what happened…", pick: "📸 Choose sections", reshot: "Change selection", remove: "Remove image", note: "Optional: you can point out the sections with the problem. We blur the amounts for your safety.", pickHint: "Tap the sections with the problem (tap again to remove).", done: "Done", pickNone: "You didn't choose any section.", chosen: "Chosen sections:", building: "Preparing…", send: "Send", cancel: "Cancel", sending: "Sending…", ok: "Thanks! We got it.", err: "Could not send. Try again.", empty: "Write the problem first.", nocap: "Could not prepare the image.", zoom: "Tap the image to view it full size." },
    bg: { btn: "Проблем", title: "Съобщи проблем", ph: "Кажи ни какво стана…", pick: "📸 Избери секции", reshot: "Смени избора", remove: "Премахни снимката", note: "По избор: може да посочиш секциите с проблема. Замъгляваме сумите за сигурност.", pickHint: "Докосни секциите с проблема (докосни пак, за да махнеш).", done: "Готово", pickNone: "Не избра нито една секция.", chosen: "Избрани секции:", building: "Подготвя…", send: "Изпрати", cancel: "Отказ", sending: "Изпраща…", ok: "Благодарим! Получихме го.", err: "Неуспешно. Опитай пак.", empty: "Първо напиши проблема.", nocap: "Снимката не можа да се подготви.", zoom: "Докосни за реален размер." }
  })[L] || { btn: "Problem", title: "Report a problem", ph: "…", pick: "Choose", reshot: "Change", remove: "Remove", note: "", pickHint: "Tap the sections.", done: "Done", pickNone: "None chosen.", chosen: "Chosen:", building: "…", send: "Send", cancel: "Cancel", sending: "…", ok: "OK", err: "Error", empty: "Write first.", nocap: "Error", zoom: "" };

  // Envía JSON con auth flexible: por token Bearer (app, window.PB_TOKEN()) o por cookie (web).
  function postJSON(url, obj) {
    return Promise.resolve(typeof window.PB_TOKEN === "function" ? window.PB_TOKEN() : null).then(function (tok) {
      var h = { "Content-Type": "application/json" };
      if (tok) h["Authorization"] = "Bearer " + tok;
      var opt = { method: "POST", headers: h, body: JSON.stringify(obj) };
      if (!tok) opt.credentials = "same-origin";
      return fetch(url, opt);
    });
  }

  function loadShot() {
    return new Promise(function (res, rej) {
      if (window.modernScreenshot) return res(window.modernScreenshot);
      var s = document.createElement("script");
      s.src = window.PB_H2C; s.onload = function () { res(window.modernScreenshot); }; s.onerror = rej;
      document.head.appendChild(s);
    });
  }

  // Rectángulos (coords de viewport) de SOLO las cantidades de dinero visibles:
  // importes con decimales de coma (34,19) o con miles de punto (1.287). Así no se
  // difuminan fechas, "18 meses", "2026", porcentajes ni la UI: solo tus importes.
  var MONEY = /\d[\d.]*,\d{2}|\d{1,3}(?:\.\d{3})+/g;
  // all=true devuelve TODAS las cifras (aunque estén fuera de la pantalla), para que al
  // capturar una tarjeta se tapen también los importes que quedan por debajo del scroll.
  function digitRects(all) {
    var de = document.documentElement;
    var W = de.clientWidth || window.innerWidth, H = de.clientHeight || window.innerHeight, rects = [];
    function inView(rc) { return all ? (rc.width > 0 && rc.height > 0) : (rc.width > 0 && rc.height > 0 && rc.bottom > 0 && rc.top < H && rc.right > 0 && rc.left < W); }
    try {
      var walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode: function (n) {
          MONEY.lastIndex = 0;
          if (!MONEY.test(n.nodeValue || "")) return NodeFilter.FILTER_REJECT;
          var p = n.parentElement; if (!p) return NodeFilter.FILTER_REJECT;
          if (p.closest("#pb-rep-dlg,#pb-rep-btn")) return NodeFilter.FILTER_REJECT;
          var st = getComputedStyle(p);
          if (st.visibility === "hidden" || st.display === "none" || +st.opacity === 0) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      var node;
      while ((node = walk.nextNode())) {
        var v = node.nodeValue || "", m; MONEY.lastIndex = 0;
        while ((m = MONEY.exec(v))) {
          try {
            var r = document.createRange();
            r.setStart(node, m.index); r.setEnd(node, m.index + m[0].length);
            var list = r.getClientRects();
            for (var i = 0; i < list.length; i++) { if (inView(list[i])) rects.push(list[i]); }
          } catch (e) { }
        }
      }
      document.body.querySelectorAll("input,textarea").forEach(function (el) {
        if (el.closest("#pb-rep-dlg")) return;
        MONEY.lastIndex = 0;
        if (MONEY.test(el.value || "")) { var rc = el.getBoundingClientRect(); if (inView(rc)) rects.push(rc); }
      });
    } catch (e) { }
    return rects;
  }

  var PH = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
  var lastCapErr = "";

  function rrPath(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    if (c.roundRect) { c.beginPath(); c.roundRect(x, y, w, h, r); return; }
    c.beginPath();
    c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function canFilter(ctx) { try { ctx.filter = "blur(2px)"; var ok = ctx.filter === "blur(2px)"; ctx.filter = "none"; return ok; } catch (e) { return false; } }

  // Tapa cada importe con una barra esmerilada redondeada y OPACA (nunca asoma la cifra).
  // rects en coords de viewport; offX/offY = origen de la tarjeta; scale = px canvas / css.
  function frostRects(ctx, copy, tmp, tctx, useFilter, scale, rects, offX, offY) {
    var cctx = copy.getContext("2d");
    rects.forEach(function (rc) {
      var padL = Math.max(5, Math.round(rc.height * 0.32));
      var padR = Math.max(10, Math.round(rc.height * 0.65));
      var padT = Math.max(3, Math.round(rc.height * 0.30));
      var padB = Math.max(4, Math.round(rc.height * 0.42));
      var bx = Math.max(0, Math.round((rc.left - offX - padL) * scale));
      var by = Math.max(0, Math.round((rc.top - offY - padT) * scale));
      var bw = Math.round(Math.min((rc.width + padL + padR) * scale, copy.width - bx));
      var bh = Math.round(Math.min((rc.height + padT + padB) * scale, copy.height - by));
      if (bw < 2 || bh < 2) return;
      var rr = Math.min(bh * 0.34, 12);
      var tint = "rgba(120,128,140,.52)";
      try {
        var px = cctx.getImageData(Math.max(0, bx - 2), Math.min(by + (bh >> 1), copy.height - 1), 1, 1).data;
        tint = "rgba(" + Math.min(255, px[0] + 64) + "," + Math.min(255, px[1] + 64) + "," + Math.min(255, px[2] + 64) + ",.52)";
      } catch (e) {}
      var th = 3, tw = Math.max(2, Math.min(Math.round(bw * th / bh), 5));
      tmp.width = tw; tmp.height = th; tctx.imageSmoothingEnabled = true; tctx.clearRect(0, 0, tw, th);
      tctx.drawImage(copy, bx, by, bw, bh, 0, 0, tw, th);
      var pcn = document.createElement("canvas"); pcn.width = bw; pcn.height = bh;
      var pcx = pcn.getContext("2d"); pcx.imageSmoothingEnabled = true;
      if (useFilter) pcx.filter = "blur(" + Math.max(2, Math.round(bh * 0.10)) + "px)";
      pcx.drawImage(tmp, 0, 0, tw, th, 0, 0, bw, bh);
      pcx.filter = "none";
      pcx.fillStyle = tint; pcx.fillRect(0, 0, bw, bh);
      ctx.save(); rrPath(ctx, bx, by, bw, bh, rr); ctx.clip(); ctx.drawImage(pcn, bx, by); ctx.restore();
    });
  }

  function msFilter(node) {
    if (!node || node.nodeType !== 1) return true;
    var id = node.id || "";
    if (id === "pb-rep-dlg" || id === "pb-rep-ov" || id === "pb-rep-btn" || id === "pb-pick-bar") return false;
    var nn = (node.nodeName || "").toLowerCase();
    if (nn.indexOf("grammarly") >= 0 || nn.indexOf("-extension") >= 0 || nn.indexOf("lastpass") >= 0) return false;
    var cn = typeof node.className === "string" ? node.className : "";
    if (/grammarly|lastpass|gramm|pb-tick/i.test(id + " " + cn)) return false;
    return true;
  }

  // Captura UNA tarjeta (subárbol pequeño → más fiable que toda la página) y tapa sus importes.
  function shotCard(ms, card) {
    var cr = card.getBoundingClientRect();
    var W = Math.max(1, Math.round(cr.width)), H = Math.max(1, Math.round(cr.height));
    var bg = getComputedStyle(card).backgroundColor;
    if (!bg || bg === "rgba(0, 0, 0, 0)" || bg === "transparent") bg = getComputedStyle(document.body).backgroundColor || "#1b1b1f";
    return ms.domToCanvas(card, {
      width: W, height: H, scale: 2, font: false, timeout: 6000, placeholderImage: PH,
      filter: msFilter, backgroundColor: bg
    }).then(function (canvas) {
      var scale = canvas.width / W;
      var ctx = canvas.getContext("2d"); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = true;
      var copy = document.createElement("canvas"); copy.width = canvas.width; copy.height = canvas.height;
      copy.getContext("2d").drawImage(canvas, 0, 0);
      var tmp = document.createElement("canvas"), tctx = tmp.getContext("2d");
      var useFilter = canFilter(ctx);
      var money = digitRects(true).filter(function (rc) {
        var cx = rc.left + rc.width / 2, cy = rc.top + rc.height / 2;
        return cx >= cr.left && cx <= cr.right && cy >= cr.top && cy <= cr.bottom;
      });
      frostRects(ctx, copy, tmp, tctx, useFilter, scale, money, cr.left, cr.top);
      return canvas;
    });
  }

  // Une las tarjetas elegidas en una sola imagen, cada una con su nombre encima.
  function combine(items) {
    var P = 36, gap = 34, labelH = 60, maxW = 0;
    items.forEach(function (it) { if (it.canvas.width > maxW) maxW = it.canvas.width; });
    var W = maxW + P * 2, total = P;
    items.forEach(function (it) { total += labelH + it.canvas.height + gap; });
    total = total - gap + P;
    var out = document.createElement("canvas"); out.width = W; out.height = Math.max(total, P * 2);
    var o = out.getContext("2d");
    o.fillStyle = "#eceff3"; o.fillRect(0, 0, out.width, out.height);
    var y = P;
    items.forEach(function (it) {
      o.fillStyle = "#2a2f38"; o.textBaseline = "middle";
      o.font = "700 26px system-ui,-apple-system,'Segoe UI',Roboto,sans-serif";
      o.fillText(it.name, P, y + labelH / 2);
      y += labelH;
      o.drawImage(it.canvas, P, y);
      y += it.canvas.height + gap;
    });
    return out.toDataURL("image/jpeg", 0.92);
  }

  // Construye la imagen de las tarjetas elegidas. Devuelve dataURL o null (motivo en lastCapErr).
  function buildImage(cards) {
    var work = loadShot().then(function (ms) {
      return cards.reduce(function (p, card) {
        return p.then(function (arr) { return shotCard(ms, card).then(function (cv) { arr.push(cv); return arr; }); });
      }, Promise.resolve([])).then(function (canvases) {
        return combine(cards.map(function (c, i) { return { name: cardName(c), canvas: canvases[i] }; }));
      });
    });
    var timed = new Promise(function (res) { setTimeout(function () { res("__timeout__"); }, 15000); });
    return Promise.race([work, timed]).then(function (r) {
      if (typeof r === "string" && r.indexOf("data:") === 0) { lastCapErr = ""; return r; }
      lastCapErr = (r === "__timeout__") ? "timeout 15s" : "vacío"; return null;
    }).catch(function (e) {
      lastCapErr = e ? ((e.name || "Error") + ": " + (e.message || e)) : "error"; return null;
    });
  }

  // ---------- Modo "elegir secciones" ----------
  var picking = false, picked = [], pickBar = null, chosenNames = null;
  function selectableCards() {
    return [].slice.call(document.querySelectorAll(".card")).filter(function (c) {
      if (c.closest("#pb-rep-dlg,#pb-rep-ov,#pb-pick-bar")) return false;
      if (c.classList.contains("auth-card") || c.classList.contains("hidden")) return false;
      var st = getComputedStyle(c);
      if (st.display === "none" || st.visibility === "hidden") return false;
      var r = c.getBoundingClientRect();
      return r.width >= 40 && r.height >= 24;
    });
  }
  function cardName(c) {
    var h = c.querySelector("h1,h2,h3,.muted,strong,label,b");
    var t = h ? (h.textContent || "").trim() : "";
    if (!t) t = (c.textContent || "").trim();
    return (t.replace(/\s+/g, " ").slice(0, 40)) || "Sección";
  }
  function addTick(c) {
    if (c.querySelector(".pb-tick")) return;
    if (getComputedStyle(c).position === "static") { c.dataset.pbpos = "1"; c.style.position = "relative"; }
    var t = document.createElement("span"); t.className = "pb-tick"; t.textContent = "✓"; c.appendChild(t);
  }
  function rmTick(c) {
    var t = c.querySelector(".pb-tick"); if (t) t.remove();
    if (c.dataset.pbpos) { c.style.position = ""; delete c.dataset.pbpos; }
  }
  function updateBar() {
    if (!pickBar) return;
    pickBar.querySelector("#pb-pick-done").textContent = TX.done + (picked.length ? " (" + picked.length + ")" : "");
  }
  function togglePick(c) {
    var i = picked.indexOf(c);
    if (i >= 0) { picked.splice(i, 1); c.classList.remove("pb-picked"); rmTick(c); }
    else { picked.push(c); c.classList.add("pb-picked"); addTick(c); }
    updateBar();
  }
  function onPickClick(e) {
    var c = e.target && e.target.closest ? e.target.closest(".card") : null;
    if (!c || !c.classList.contains("pb-pick")) return;
    e.preventDefault(); e.stopPropagation(); togglePick(c);
  }
  function startPick() {
    if (picking) return;
    picking = true; picked = [];
    var rb = document.getElementById("pb-rep-btn"); if (rb) rb.style.display = "none";
    dlg.close();
    selectableCards().forEach(function (c) { c.classList.add("pb-pick"); });
    document.addEventListener("click", onPickClick, true);
    pickBar = document.createElement("div"); pickBar.id = "pb-pick-bar";
    pickBar.innerHTML = '<span id="pb-pick-hint">' + TX.pickHint + '</span>' +
      '<button type="button" id="pb-pick-cancel">' + TX.cancel + '</button>' +
      '<button type="button" id="pb-pick-done">' + TX.done + '</button>';
    document.body.appendChild(pickBar);
    pickBar.querySelector("#pb-pick-cancel").addEventListener("click", function () { endPick(false); });
    pickBar.querySelector("#pb-pick-done").addEventListener("click", function () { endPick(true); });
  }
  function cleanupPick() {
    document.removeEventListener("click", onPickClick, true);
    [].slice.call(document.querySelectorAll(".card.pb-pick")).forEach(function (c) {
      c.classList.remove("pb-pick", "pb-picked"); rmTick(c);
    });
    if (pickBar) { pickBar.remove(); pickBar = null; }
    var rb = document.getElementById("pb-rep-btn"); if (rb) rb.style.display = "";
    picking = false;
  }
  function endPick(ok) {
    var cards = picked.slice();
    cleanupPick();
    dlg.showModal();
    var note = dlg.querySelector("#pb-rep-note");
    if (!ok) { note.textContent = TX.note; return; }
    if (!cards.length) { note.textContent = TX.pickNone; setShotBtn(TX.pick, false); return; }
    var names = cards.map(cardName);
    chosenNames = names;
    note.textContent = TX.chosen + " " + names.join(", ");
    setShotBtn(TX.building, true);
    buildImage(cards).then(function (url) {
      if (!url) { setShotBtn(TX.pick, false); note.textContent = TX.nocap + (lastCapErr ? " [" + lastCapErr + "]" : ""); return; }
      foto = url; showPreview(url);
      setShotBtn(TX.reshot, false);
      note.textContent = TX.chosen + " " + names.join(", ");
    });
  }

  var dlg, ov, foto = null;
  function buildUI() {
    var st = document.createElement("style");
    st.textContent =
      "#pb-rep-btn{position:fixed;left:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 78px);z-index:50;" +
      "background:var(--card,#1b1b1f);color:var(--text,#fff);border:1px solid var(--line,#333);border-radius:999px;" +
      "padding:9px 14px;font:inherit;font-size:13px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.35);opacity:.92}" +
      "#pb-rep-btn:hover{opacity:1}" +
      "#pb-rep-dlg{border:none;border-radius:16px;padding:18px;max-width:460px;width:92vw;background:var(--card,#1b1b1f);color:var(--text,#fff)}" +
      "#pb-rep-dlg::backdrop{background:rgba(0,0,0,.5)}" +
      "#pb-rep-ov{display:none;position:fixed;inset:0;z-index:100;background:rgba(8,10,14,.98);overflow:auto;padding:16px;text-align:center;-webkit-overflow-scrolling:touch}" +
      "#pb-rep-ov img{display:block;margin:12px auto;max-width:100%;height:auto;background:#fff;border-radius:6px;box-shadow:0 0 0 2px rgba(255,255,255,.2);cursor:zoom-in}" +
      "#pb-rep-ov img.zoomed{max-width:none;margin:12px 0;cursor:zoom-out}" +
      "#pb-rep-ovx{position:fixed;top:12px;right:14px;z-index:101;background:#fff;color:#000;border:none;border-radius:999px;width:42px;height:42px;font-size:20px;line-height:42px;cursor:pointer}" +
      ".pb-pick{outline:2px dashed var(--accent,#2f6f5e)!important;outline-offset:2px;cursor:pointer}" +
      ".pb-pick.pb-picked{outline:3px solid var(--accent,#2f6f5e)!important;box-shadow:0 0 0 3px rgba(47,111,94,.25)!important}" +
      ".pb-tick{position:absolute;top:6px;right:6px;z-index:3;background:var(--accent,#2f6f5e);color:#fff;width:26px;height:26px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:700;box-shadow:0 2px 6px rgba(0,0,0,.45);pointer-events:none}" +
      "#pb-pick-bar{position:fixed;left:0;right:0;bottom:0;z-index:1000;background:var(--card,#1b1b1f);color:var(--text,#fff);border-top:1px solid var(--line,#333);padding:10px 14px calc(10px + env(safe-area-inset-bottom,0px));display:flex;gap:10px;align-items:center;box-shadow:0 -4px 16px rgba(0,0,0,.4)}" +
      "#pb-pick-hint{flex:1;font-size:13px;color:var(--muted,#aaa);line-height:1.3}" +
      "#pb-pick-bar button{font:inherit;font-size:14px;border-radius:999px;padding:9px 16px;cursor:pointer;border:1px solid var(--line,#333);background:transparent;color:var(--text,#fff)}" +
      "#pb-pick-done{background:var(--accent,#2f6f5e)!important;color:#fff!important;border-color:transparent!important;font-weight:600}";
    document.head.appendChild(st);

    var btn = document.createElement("button");
    btn.id = "pb-rep-btn"; btn.type = "button"; btn.textContent = "🛟 " + TX.btn;
    btn.setAttribute("aria-label", TX.title);
    document.body.appendChild(btn);

    dlg = document.createElement("dialog"); dlg.id = "pb-rep-dlg";
    dlg.innerHTML =
      '<form method="dialog"><h3 style="margin:0 0 10px">' + TX.title + '</h3>' +
      '<textarea id="pb-rep-txt" rows="4" placeholder="' + TX.ph.replace(/"/g, "&quot;") + '" maxlength="3000" style="width:100%;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--text);font:inherit;resize:vertical"></textarea>' +
      '<div style="margin-top:10px"><button type="button" class="btn ghost" id="pb-rep-shot"></button></div>' +
      '<div id="pb-rep-cap" style="margin-top:10px"></div>' +
      '<p class="muted small" id="pb-rep-note" style="margin:8px 0 0"></p>' +
      '<div class="row" style="gap:8px;margin-top:12px;flex-wrap:wrap"><span class="spacer"></span>' +
      '<button type="button" class="btn ghost" id="pb-rep-x">' + TX.cancel + '</button>' +
      '<button type="button" class="btn" id="pb-rep-send">' + TX.send + '</button></div></form>';
    document.body.appendChild(dlg);

    ov = document.createElement("div"); ov.id = "pb-rep-ov";
    ov.innerHTML = '<button type="button" id="pb-rep-ovx" aria-label="Cerrar">✕</button><img alt="">';
    document.body.appendChild(ov);
    var ovImg = ov.querySelector("img");
    function cerrarOv() { ov.style.display = "none"; ovImg.classList.remove("zoomed"); ovImg.style.width = ""; }
    ov.addEventListener("click", function (e) { if (e.target === ov || e.target.id === "pb-rep-ovx") cerrarOv(); });
    ovImg.addEventListener("click", function (e) {
      e.stopPropagation();
      if (ovImg.classList.toggle("zoomed")) ovImg.style.width = Math.max(320, Math.round(ovImg.naturalWidth / 2)) + "px";
      else ovImg.style.width = "";
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && ov.style.display === "block") cerrarOv(); });

    btn.addEventListener("click", open);
    dlg.querySelector("#pb-rep-x").addEventListener("click", function () { dlg.close(); });
    dlg.querySelector("#pb-rep-send").addEventListener("click", send);
    dlg.querySelector("#pb-rep-shot").addEventListener("click", startPick);
  }

  function setShotBtn(label, disabled) {
    var b = dlg.querySelector("#pb-rep-shot"); b.textContent = label; b.disabled = !!disabled;
  }

  function open() {
    foto = null; chosenNames = null;
    dlg.querySelector("#pb-rep-txt").value = "";
    dlg.querySelector("#pb-rep-cap").innerHTML = "";
    dlg.querySelector("#pb-rep-note").textContent = TX.note;
    setShotBtn(TX.pick, false);
    dlg.showModal();
  }

  function showPreview(dataURL) {
    var cap = dlg.querySelector("#pb-rep-cap");
    cap.innerHTML = '<div style="background:#eceff3;border:1px solid var(--line);border-radius:12px;padding:6px;display:inline-block;max-width:100%">' +
      '<img id="pb-rep-img" src="' + dataURL + '" alt="" style="display:block;max-width:100%;max-height:360px;border-radius:7px;cursor:zoom-in"></div>' +
      '<div class="muted small" style="margin-top:6px">👆 ' + TX.zoom + '</div>' +
      '<button type="button" class="btn ghost sm" id="pb-rep-rm" style="margin-top:6px">' + TX.remove + '</button>';
    cap.querySelector("#pb-rep-img").addEventListener("click", function () {
      var oi = ov.querySelector("img");
      oi.classList.remove("zoomed"); oi.style.width = "";
      oi.src = dataURL; ov.scrollTop = 0; ov.scrollLeft = 0; ov.style.display = "block";
    });
    cap.querySelector("#pb-rep-rm").addEventListener("click", function () {
      foto = null; chosenNames = null; cap.innerHTML = ""; setShotBtn(TX.pick, false);
      dlg.querySelector("#pb-rep-note").textContent = TX.note;
    });
  }

  function send() {
    var txt = dlg.querySelector("#pb-rep-txt").value.trim();
    var note = dlg.querySelector("#pb-rep-note");
    if (!txt) { note.textContent = TX.empty; return; }
    var payload = { texto: txt, lang: L, plat: window.PB_PLAT || "web", version: window.PB_VER || "" };
    if (foto) payload.foto = foto;
    if (chosenNames && chosenNames.length) payload.secciones = chosenNames;
    var sb = dlg.querySelector("#pb-rep-send"); sb.disabled = true; note.textContent = TX.sending;
    postJSON(window.PB_API_MSG, payload)
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function () { dlg.close(); alert(TX.ok); })
      .catch(function () { note.textContent = TX.err; })
      .then(function () { sb.disabled = false; });
  }

  if (document.readyState !== "loading") buildUI();
  else document.addEventListener("DOMContentLoaded", buildUI);
})();
