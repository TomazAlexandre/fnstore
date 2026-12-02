/* ============================================================
   FN DESIGN — núcleo do site: layout, carrinho, imagens provisórias
   ============================================================ */
(function () {
  "use strict";
  const C = window.FN_CONFIG, P = window.FN_PRODUTOS;
  const FN = (window.FN = {});

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const brl = n => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  FN.$ = $; FN.$$ = $$; FN.brl = brl; FN.esc = esc;

  const LINHAS = {
    art:         { nome: "FN ART",         desc: "Arte para ambientes" },
    living:      { nome: "FN LIVING",      desc: "Madeira rústica e decoração" },
    collections: { nome: "FN COLLECTIONS", desc: "The Art of Speed" }
  };
  const SUBS = {
    originais: "Obras originais", releituras: "Releituras", madeira: "Madeira rústica",
    circuitos: "Circuitos", icones: "Ícones"
  };
  FN.LINHAS = LINHAS; FN.SUBS = SUBS;

  /* ---------- contato ---------- */
  const waOk   = () => C.whatsapp && !/^5500000/.test(C.whatsapp);
  const mailOk = () => C.email && !/seudominio/.test(C.email);
  FN.contatoConfigurado = () => waOk() || mailOk() || !!C.formEndpoint;
  FN.wa   = txt => `https://wa.me/${C.whatsapp}${txt ? "?text=" + encodeURIComponent(txt) : ""}`;
  FN.mail = (assunto, corpo) => `mailto:${C.email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;

  /* ---------- produtos ---------- */
  FN.produto = id => P.find(p => p.id === id);
  FN.precoMin = p => p.tamanhos ? Math.min(...p.tamanhos.map(t => t.preco)) : p.preco;
  FN.preco = (p, t = 0, m = 0) => {
    if (!p.tamanhos) return p.preco;
    const extra = p.molduras && p.molduras[m] ? (p.molduras[m].extra[t] || 0) : 0;
    return p.tamanhos[t].preco + extra;
  };
  FN.prazo = p => C.prazos[p.linha];
  FN.imgSrc = (p, n = 1) => `img/produtos/${p.id}-${n}.jpg`;

  /* ---------- imagens provisórias (ilustração gerada) ---------- */
  function rng(seed) { let a = 0; for (const ch of seed) a = (a * 31 + ch.charCodeAt(0)) >>> 0;
    return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const PAL = ["#B07A55", "#24393F", "#D8B87A", "#67786C", "#C94F40", "#8A5B3C", "#3E5A7A", "#D6A89B"];
  function placeholder(p) {
    const r = rng(p.id), pick = a => a[Math.floor(r() * a.length)];
    let body = "";
    const W = 400, H = 500;
    if (p.linha === "art") {
      let sh = "";
      for (let i = 0; i < 5; i++) {
        const c = pick(PAL), t = r();
        const x = 40 + r() * 220, y = 40 + r() * 280, s = 70 + r() * 150;
        if (t < .34) sh += `<circle cx="${x + s / 2}" cy="${y + s / 2}" r="${s / 2}" fill="${c}" opacity=".92"/>`;
        else if (t < .67) sh += `<polygon points="${x},${y + s} ${x + s * .6},${y} ${x + s * 1.2},${y + s}" fill="${c}" opacity=".92"/>`;
        else sh += `<rect x="${x}" y="${y}" width="${s * 1.1}" height="${s * .8}" fill="${c}" opacity=".92" transform="rotate(${Math.round(r() * 30 - 15)} ${x} ${y})"/>`;
      }
      body = `<rect width="${W}" height="${H}" fill="#EAE5DC"/><rect x="26" y="26" width="348" height="448" fill="#F6F4EE" stroke="#C9BEAA" stroke-width="3"/><clipPath id="c"><rect x="54" y="54" width="292" height="392"/></clipPath><rect x="54" y="54" width="292" height="392" fill="#D9D2C4"/><g clip-path="url(#c)"><g transform="translate(30 40)">${sh}</g></g>`;
    } else if (p.linha === "collections") {
      let art = "";
      if (p.forma === "circuito") {
        const n = 9, cx = 200, cy = 250, pts = [];
        for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, rr = 70 + r() * 95; pts.push([cx + Math.cos(a) * rr * 1.1, cy + Math.sin(a) * rr * .95]); }
        const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        let d = `M${mid(pts[n - 1], pts[0]).join(",")}`;
        for (let i = 0; i < n; i++) d += ` Q${pts[i].join(",")} ${mid(pts[i], pts[(i + 1) % n]).join(",")}`;
        art = `<path d="${d}Z" fill="none" stroke="#EAE5DC" stroke-width="16" stroke-linejoin="round"/><path d="${d}Z" fill="none" stroke="#B08A4A" stroke-width="2.5" stroke-dasharray="10 8"/>`;
      } else {
        let st = ""; for (let i = 0; i < 7; i++) st += `<polygon points="${40 + i * 48},446 ${88 + i * 48},446 ${208 + i * 48},54 ${160 + i * 48},54" fill="${i % 2 ? "#C94F40" : "#EAE5DC"}" opacity="${i % 2 ? .9 : .16}"/>`;
        art = `<clipPath id="c"><rect x="54" y="54" width="292" height="392"/></clipPath><g clip-path="url(#c)"><g transform="translate(-40 0)">${st}</g></g><circle cx="200" cy="250" r="52" fill="none" stroke="#B08A4A" stroke-width="3"/>`;
      }
      body = `<rect width="${W}" height="${H}" fill="#1F262E"/><rect x="24" y="24" width="352" height="452" fill="#10151a" stroke="#B08A4A" stroke-width="3"/><rect x="48" y="48" width="304" height="404" fill="#27343E"/>${art}`;
    } else {
      const W0 = "#8A5F3F", W1 = "#6F4A2F", f = p.forma;
      let obj = "";
      if (f === "mesa-centro") obj = `<rect x="60" y="270" width="280" height="30" rx="5" fill="${W0}"/><rect x="85" y="300" width="26" height="100" fill="${W1}"/><rect x="289" y="300" width="26" height="100" fill="${W1}"/><path d="M185 270 q-10 -50 15 -60 q25 10 15 60z" fill="#B8A38B"/><path d="M200 212 l-24 -64 M200 212 l26 -58" stroke="#4d6350" stroke-width="3"/>`;
      else if (f === "mesa-lateral") obj = `<rect x="110" y="250" width="180" height="26" rx="5" fill="${W0}"/><rect x="128" y="276" width="22" height="125" fill="${W1}"/><rect x="250" y="276" width="22" height="125" fill="${W1}"/><rect x="150" y="215" width="100" height="35" rx="4" fill="#B8A38B"/>`;
      else if (f === "tabua") obj = `<g transform="rotate(-12 200 280)"><rect x="80" y="230" width="240" height="110" rx="14" fill="${W0}"/><circle cx="108" cy="285" r="10" fill="#EAE5DC"/><ellipse cx="220" cy="285" rx="52" ry="30" fill="#D8B87A" opacity=".8"/></g>`;
      else if (f === "bandeja") obj = `<rect x="70" y="270" width="260" height="80" rx="10" fill="${W0}"/><rect x="86" y="284" width="228" height="52" rx="6" fill="${W1}"/><rect x="48" y="296" width="30" height="14" rx="6" fill="${W0}"/><rect x="322" y="296" width="30" height="14" rx="6" fill="${W0}"/><rect x="130" y="238" width="34" height="32" fill="#EAE5DC"/><rect x="190" y="250" width="70" height="20" fill="#B8A38B"/>`;
      else obj = `<rect x="95" y="270" width="210" height="34" rx="5" fill="${W0}"/><rect x="112" y="304" width="26" height="96" fill="${W1}"/><rect x="262" y="304" width="26" height="96" fill="${W1}"/>`;
      body = `<rect width="${W}" height="${H}" fill="#EAE5DC"/><rect y="400" width="${W}" height="100" fill="#C8B8A0"/>${obj}`;
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${body}<text x="200" y="492" text-anchor="middle" font-family="sans-serif" font-size="11" letter-spacing="3" fill="${p.linha === "collections" ? "#B08A4A" : "#8d8575"}">IMAGEM EM BREVE</text></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  FN.placeholder = placeholder;
  FN.imgFallback = (el, id) => { el.onerror = null; el.src = placeholder(FN.produto(id)); };
  FN.img = (p, n = 1, cls = "") =>
    `<img ${cls ? `class="${cls}"` : ""} src="${FN.imgSrc(p, n)}" alt="${esc(p.nome)}" loading="lazy" onerror="FN.imgFallback(this,'${p.id}')">`;

  /* ---------- card de produto ---------- */
  FN.card = p => `
    <a class="card" href="produto.html?id=${p.id}">
      <div class="ph">${FN.img(p, 1)}<span class="tag">${LINHAS[p.linha].nome}</span></div>
      <h3>${esc(p.nome)}</h3>
      <p class="sub">${esc(p.curto)}</p>
      <p class="price">${p.tamanhos ? "<small>a partir de</small> " : ""}${brl(FN.precoMin(p))}</p>
    </a>`;

  /* ---------- carrinho (localStorage) ---------- */
  const KEY = "fn_cart_v1";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  const save = c => { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} FN.updateCount(); };
  FN.cart = {
    all: load,
    add(id, t, m, q) {
      const c = load(), i = c.findIndex(x => x.id === id && x.t === t && x.m === m);
      if (i >= 0) c[i].q += q; else c.push({ id, t, m, q });
      save(c);
    },
    set(i, q) { const c = load(); if (!c[i]) return; if (q < 1) c.splice(i, 1); else c[i].q = Math.min(q, 20); save(c); },
    remove(i) { const c = load(); c.splice(i, 1); save(c); },
    clear() { save([]); },
    lines() {
      return load().map((x, i) => {
        const p = FN.produto(x.id); if (!p) return null;
        const unit = FN.preco(p, x.t, x.m);
        const partes = [];
        if (p.tamanhos) { partes.push(p.tamanhos[x.t].label); if (p.molduras) partes.push(p.molduras[x.m].label); }
        return { i, p, q: x.q, unit, total: unit * x.q, variante: partes.join(" · ") };
      }).filter(Boolean);
    },
    subtotal() { return this.lines().reduce((s, l) => s + l.total, 0); },
    count() { return load().reduce((s, x) => s + x.q, 0); }
  };
  FN.updateCount = () => {
    const n = FN.cart.count();
    $$(".cart-link .count").forEach(el => { el.textContent = n; el.classList.toggle("zero", n === 0); });
  };

  /* ---------- toast ---------- */
  FN.toast = msg => {
    let t = $(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2800);
  };

  /* ---------- layout: header e footer ---------- */
  function layout() {
    const page = document.body.dataset.page || "";
    const link = (href, txt, key) => `<a href="${href}" class="${page === key ? "on" : ""}">${txt}</a>`;
    const hd = $("#site-header");
    if (hd) hd.innerHTML = `
      <div class="topbar">Envio para todo o Brasil · Produção sob demanda · Curadoria própria</div>
      <header class="site-header"><div class="wrap bar">
        <button class="burger" aria-label="Abrir menu" aria-expanded="false"><i></i><i></i><i></i></button>
        <a class="brand" href="index.html" aria-label="FN Design — início"><img src="img/logo.svg" alt=""><span>FN DESIGN</span></a>
        <nav class="nav" aria-label="Principal">
          ${link("loja.html?linha=art", "FN ART", "art")}
          ${link("loja.html?linha=living", "FN LIVING", "living")}
          ${link("loja.html?linha=collections", "FN COLLECTIONS", "collections")}
          ${link("my-motorsport-art.html", "My Motorsport Art", "motorsport")}
          ${link("sobre.html", "Sobre", "sobre")}
        </nav>
        <a class="cart-link" href="carrinho.html" aria-label="Carrinho">Carrinho <span class="count zero">0</span></a>
      </div></header>`;

    const ft = $("#site-footer");
    if (ft) {
      const e = C.empresa || {};
      ft.innerHTML = `
      <footer class="site-footer"><div class="wrap">
        <div class="foot-grid">
          <div>
            <div class="foot-brand"><img src="img/logo-branco.svg" alt=""><span>FN DESIGN</span></div>
            <p>${esc(C.slogan)}. Catálogo selecionado, produção sob demanda e envio para todo o Brasil.</p>
          </div>
          <div><h5>Loja</h5>
            <a href="loja.html">Todos os produtos</a><a href="loja.html?linha=art">FN ART</a>
            <a href="loja.html?linha=living">FN LIVING</a><a href="loja.html?linha=collections">FN COLLECTIONS</a>
            <a href="my-motorsport-art.html">My Motorsport Art</a></div>
          <div><h5>Ajuda</h5>
            <a href="contato.html">Contato e perguntas frequentes</a>
            <a href="politicas.html#envio">Envio e prazos</a><a href="politicas.html#trocas">Trocas e devoluções</a>
            <a href="politicas.html#termos">Termos de uso</a><a href="politicas.html#privacidade">Privacidade</a></div>
          <div><h5>Fale com a gente</h5>
            ${mailOk() ? `<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>` : ""}
            ${waOk() ? `<a href="${FN.wa("Olá! Vim pelo site da FN Design.")}" target="_blank" rel="noopener">WhatsApp</a>` : ""}
            ${C.instagram ? `<a href="${esc(C.instagram)}" target="_blank" rel="noopener">Instagram</a>` : ""}
            <p style="margin-top:8px;font-size:.84rem">${esc(C.pagamentoTexto)}</p></div>
        </div>
        <div class="copy"><span>© ${new Date().getFullYear()} ${esc(C.marca)}. Todos os direitos reservados.</span>
          <span>${[e.razaoSocial, e.cnpj ? "CNPJ " + e.cnpj : "", e.endereco].filter(Boolean).map(esc).join(" · ")}</span></div>
      </div></footer>
      ${waOk() ? `<a class="wa-float" href="${FN.wa("Olá! Vim pelo site da FN Design.")}" target="_blank" rel="noopener" aria-label="Falar no WhatsApp"><svg viewBox="0 0 32 32"><path d="M4 5h24v17H15l-7 6v-6H4z"/></svg></a>` : ""}`;
    }

    const b = $(".burger");
    if (b) b.addEventListener("click", () => {
      const o = $(".nav").classList.toggle("open"); b.classList.toggle("open", o); b.setAttribute("aria-expanded", o);
    });
    FN.updateCount();

    /* data-attributes de contato em qualquer página */
    $$("[data-wa]").forEach(a => { if (waOk()) a.href = FN.wa(a.dataset.wa); else a.style.display = "none"; });
    $$("[data-email]").forEach(a => { if (!mailOk() && a.dataset.hide) { a.style.display = "none"; return; } a.href = "mailto:" + C.email; if (!a.dataset.keep) a.textContent = C.email; });
    $$("[data-ig]").forEach(a => { if (C.instagram) a.href = C.instagram; else a.style.display = "none"; });
    $$("[data-razao]").forEach(el => { el.textContent = (C.empresa && C.empresa.razaoSocial) || C.marca; });
    $$("[data-prazo]").forEach(el => { el.textContent = C.prazos[el.dataset.prazo]; });
  }
  FN.waOk = waOk; FN.mailOk = mailOk;

  document.addEventListener("DOMContentLoaded", layout);
})();
