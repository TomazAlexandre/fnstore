/* ============================================================
   FN DESIGN — lógica de cada página
   ============================================================ */
(function () {
  "use strict";
  const FN = window.FN, C = window.FN_CONFIG, P = window.FN_PRODUTOS;
  const { $, $$, brl, esc } = FN;
  const qs = new URLSearchParams(location.search);
  const page = document.body.dataset.page;

  /* ---------------- HOME ---------------- */
  function home() {
    $("#destaques").innerHTML = P.filter(p => p.destaque).map(FN.card).join("");
  }

  /* ---------------- LOJA ---------------- */
  function loja() {
    let linha = qs.get("linha") || "todos", sub = qs.get("sub") || "", ord = "rel";
    const chipsEl = $("#chips"), subEl = $("#subchips"), gridEl = $("#grid"), cnt = $("#cnt");
    const linhasSubs = { art: ["originais", "releituras"], living: [], collections: ["circuitos", "icones"] };

    function draw() {
      chipsEl.innerHTML = [["todos", "Todos"], ...Object.entries(FN.LINHAS).map(([k, v]) => [k, v.nome])]
        .map(([k, t]) => `<button class="chip ${linha === k ? "on" : ""}" data-l="${k}">${t}</button>`).join("");
      const subs = linhasSubs[linha] || [];
      subEl.innerHTML = subs.length ? [["", "Todas"], ...subs.map(s => [s, FN.SUBS[s]])]
        .map(([k, t]) => `<button class="chip ${sub === k ? "on" : ""}" data-s="${k}">${t}</button>`).join("") : "";
      subEl.style.display = subs.length ? "" : "none";

      let list = P.filter(p => (linha === "todos" || p.linha === linha) && (!sub || p.sub === sub));
      if (ord === "menor") list.sort((a, b) => FN.precoMin(a) - FN.precoMin(b));
      if (ord === "maior") list.sort((a, b) => FN.precoMin(b) - FN.precoMin(a));
      gridEl.innerHTML = list.length ? list.map(FN.card).join("") : `<p class="empty">Nenhum produto nesta seleção.</p>`;
      cnt.textContent = list.length + (list.length === 1 ? " produto" : " produtos");

      const head = linha === "todos" ? { t: "Loja", d: "Obras, peças de madeira e a coleção The Art of Speed, com curadoria FN Design." }
        : { t: FN.LINHAS[linha].nome, d: { art: "Obras autorais assinadas e releituras de grandes artistas, produzidas sob demanda.", living: "Madeira rústica e decoração selecionadas com fornecedor parceiro e curadoria FN Design.", collections: "The Art of Speed: obras inspiradas em circuitos internacionais e nos grandes ícones do automobilismo." }[linha] };
      $("#ph-title").textContent = head.t; $("#ph-desc").textContent = head.d;
      document.title = head.t + " — FN Design";
      document.body.dataset.page = linha === "todos" ? "loja" : linha;
      $$(".nav a").forEach(a => a.classList.toggle("on", a.href.includes("linha=" + linha)));
    }
    chipsEl.addEventListener("click", e => { const b = e.target.closest("[data-l]"); if (!b) return; linha = b.dataset.l; sub = ""; history.replaceState(null, "", linha === "todos" ? "loja.html" : "loja.html?linha=" + linha); draw(); });
    subEl.addEventListener("click", e => { const b = e.target.closest("[data-s]"); if (!b) return; sub = b.dataset.s; draw(); });
    $("#ord").addEventListener("change", e => { ord = e.target.value; draw(); });
    draw();
  }

  /* ---------------- PRODUTO ---------------- */
  function produto() {
    const p = FN.produto(qs.get("id"));
    const root = $("#pdp");
    if (!p) { root.innerHTML = `<div class="empty" style="grid-column:1/-1"><h2>Produto não encontrado</h2><p style="margin:12px 0 24px">Ele pode ter saído do catálogo.</p><a class="btn" href="loja.html">Ver a loja</a></div>`; return; }
    let t = 0, m = 0, q = 1, img = 1;
    document.title = `${p.nome} — ${FN.LINHAS[p.linha].nome} | FN Design`;
    const md = document.createElement("meta"); md.name = "description"; md.content = p.curto + " " + p.descricao.slice(0, 120); document.head.appendChild(md);
    document.body.dataset.page = p.linha;
    $$(".nav a").forEach(a => a.classList.toggle("on", a.href.includes("linha=" + p.linha)));

    $("#crumbs").innerHTML = `<a href="index.html">Início</a> / <a href="loja.html?linha=${p.linha}">${FN.LINHAS[p.linha].nome}</a> / ${esc(p.nome)}`;

    const thumbs = [1, 2, 3, 4].map(n => `<button data-n="${n}" class="${n === 1 ? "on" : ""}" aria-label="Foto ${n}"><img src="${FN.imgSrc(p, n)}" alt="" onerror="${n === 1 ? `FN.imgFallback(this,'${p.id}')` : "this.parentNode.remove()"}"></button>`).join("");
    const opcoes = p.tamanhos ? `
      <div class="opt"><label class="t">Tamanho</label><div class="pills" id="o-t">${p.tamanhos.map((x, i) => `<button class="pill ${i === 0 ? "on" : ""}" data-i="${i}">${x.label}</button>`).join("")}</div></div>
      <div class="opt"><label class="t">Moldura</label><div class="pills" id="o-m">${p.molduras.map((x, i) => `<button class="pill ${i === 0 ? "on" : ""}" data-i="${i}">${x.label}</button>`).join("")}</div></div>` : "";
    const specs = p.tamanhos
      ? `<li><b>Materiais:</b> ${esc(p.materiais)}</li><li><b>Tamanhos:</b> ${p.tamanhos.map(x => x.label).join(", ")}</li><li><b>Produção:</b> sob demanda, após a confirmação do pedido.</li>`
      : `<li><b>Medidas:</b> ${esc(p.medidas)}</li><li><b>Peso:</b> ${esc(p.peso)}</li><li><b>Materiais:</b> ${esc(p.materiais)}</li><li><b>Origem:</b> peça selecionada e curada pela FN Design, produzida por fornecedor parceiro.</li>`;

    root.innerHTML = `
      <div class="gallery"><div class="main"><img id="main-img" src="${FN.imgSrc(p, 1)}" alt="${esc(p.nome)}" onerror="FN.imgFallback(this,'${p.id}')"></div><div class="thumbs" id="thumbs">${thumbs}</div></div>
      <div class="pdp-info">
        <span class="eyebrow">${FN.LINHAS[p.linha].nome} · ${FN.SUBS[p.sub]}</span>
        <h1>${esc(p.nome)}</h1>
        <p class="short">${esc(p.curto)}</p>
        <div class="pdp-price" id="price"></div>
        <p style="color:var(--muted);margin-top:14px">${esc(p.descricao)}</p>
        ${opcoes}
        <div class="buy">
          <div class="qty"><button id="q-" aria-label="Diminuir">−</button><span id="q">1</span><button id="q+" aria-label="Aumentar">+</button></div>
          <button class="btn" id="add">Adicionar ao carrinho</button>
        </div>
        ${p.aviso ? `<div class="notice">${esc(p.aviso)}</div>` : ""}
        <div class="meta">
          <details open><summary>Especificações</summary><ul>${specs}</ul></details>
          <details><summary>Cuidados</summary><p>${esc(p.cuidados)}</p></details>
          <details><summary>Prazo e envio</summary><p>Produção estimada: <b>${FN.prazo(p)}</b>, mais o prazo de entrega da transportadora. ${esc(C.freteTexto)} Enviamos para todo o Brasil, com embalagem protegida.</p></details>
          <details><summary>Trocas e devoluções</summary><p>Você tem 7 dias corridos após o recebimento para desistir da compra. Em caso de avaria no transporte ou defeito, resolvemos sem custo. <a href="politicas.html#trocas" style="text-decoration:underline">Ver política completa</a>.</p></details>
        </div>
        ${FN.waOk() ? `<p style="margin-top:22px;font-size:.92rem"><a class="link" target="_blank" rel="noopener" href="${FN.wa("Olá! Tenho uma dúvida sobre: " + p.nome)}">Tirar dúvidas pelo WhatsApp</a></p>` : ""}
      </div>`;

    const price = () => { $("#price").innerHTML = brl(FN.preco(p, t, m)) + (p.tamanhos ? `<small>${p.tamanhos[t].label}</small>` : ""); };
    price();
    $("#thumbs").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; img = +b.dataset.n; $("#main-img").onerror = () => FN.imgFallback($("#main-img"), p.id); $("#main-img").src = FN.imgSrc(p, img); $$("#thumbs button").forEach(x => x.classList.toggle("on", x === b)); });
    const pills = (id, set) => { const el = $(id); if (!el) return; el.addEventListener("click", e => { const b = e.target.closest(".pill"); if (!b) return; $$(".pill", el).forEach(x => x.classList.toggle("on", x === b)); set(+b.dataset.i); price(); }); };
    pills("#o-t", i => t = i); pills("#o-m", i => m = i);
    $("#q-").onclick = () => { q = Math.max(1, q - 1); $("#q").textContent = q; };
    $("#q\\+").onclick = () => { q = Math.min(20, q + 1); $("#q").textContent = q; };
    $("#add").onclick = () => { FN.cart.add(p.id, t, m, q); FN.toast(`${p.nome} adicionado ao carrinho`); };

    /* relacionados */
    const rel = P.filter(x => x.linha === p.linha && x.id !== p.id).slice(0, 4);
    $("#rel").innerHTML = rel.map(FN.card).join("");

    /* SEO: dados estruturados do produto */
    const ld = document.createElement("script"); ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "Product", name: p.nome, description: p.descricao, brand: { "@type": "Brand", name: "FN Design" },
      image: location.origin && location.protocol.startsWith("http") ? location.origin + location.pathname.replace(/[^/]*$/, "") + FN.imgSrc(p, 1) : FN.imgSrc(p, 1),
      offers: { "@type": "Offer", priceCurrency: "BRL", price: FN.preco(p, 0, 0), availability: "https://schema.org/InStock" } });
    document.head.appendChild(ld);
  }

  /* ---------------- CARRINHO ---------------- */
  function carrinho() {
    const list = $("#items"), sum = $("#sum"), form = $("#checkout"), conf = $("#confirm");

    function draw() {
      const L = FN.cart.lines();
      $("#cart-empty").style.display = L.length ? "none" : "";
      $("#cart-full").style.display = L.length ? "" : "none";
      list.innerHTML = L.map(l => `
        <div class="item">
          <a href="produto.html?id=${l.p.id}">${FN.img(l.p, 1)}</a>
          <div><h4><a href="produto.html?id=${l.p.id}">${esc(l.p.nome)}</a></h4>
            <small>${FN.LINHAS[l.p.linha].nome}${l.variante ? " · " + esc(l.variante) : ""}</small>
            <div class="qty" style="display:inline-flex;margin-top:10px"><button data-a="-" data-i="${l.i}" aria-label="Diminuir">−</button><span>${l.q}</span><button data-a="+" data-i="${l.i}" aria-label="Aumentar">+</button></div><br>
            <button class="rm" data-a="x" data-i="${l.i}">Remover</button></div>
          <div class="ln">${brl(l.total)}<small>${brl(l.unit)} cada</small></div>
        </div>`).join("");
      sum.innerHTML = `<div class="row"><span>Subtotal</span><span>${brl(FN.cart.subtotal())}</span></div>
        <div class="row"><span>Frete</span><span style="color:var(--muted);font-size:.88rem">calculado pelo CEP</span></div>
        <div class="row total"><span>Total</span><span>${brl(FN.cart.subtotal())}<small style="font-family:var(--sans);font-size:.72rem;color:var(--muted)"> + frete</small></span></div>`;
    }
    list.addEventListener("click", e => {
      const b = e.target.closest("[data-a]"); if (!b) return; const i = +b.dataset.i, cur = FN.cart.all()[i]; if (!cur) return;
      if (b.dataset.a === "x") FN.cart.remove(i); else FN.cart.set(i, cur.q + (b.dataset.a === "+" ? 1 : -1));
      draw();
    });

    /* máscara simples de CEP e telefone */
    $("#cep").addEventListener("input", e => { let v = e.target.value.replace(/\D/g, "").slice(0, 8); if (v.length > 5) v = v.slice(0, 5) + "-" + v.slice(5); e.target.value = v; });

    form.addEventListener("submit", e => {
      e.preventDefault();
      const L = FN.cart.lines(); if (!L.length) return;
      const d = Object.fromEntries(new FormData(form).entries());
      const linhas = L.map(l => `• ${l.q}x ${l.p.nome}${l.variante ? " (" + l.variante + ")" : ""} — ${brl(l.total)}`).join("\n");
      const msg = `NOVO PEDIDO — ${C.marca}\n\n${linhas}\n\nSubtotal: ${brl(FN.cart.subtotal())} (frete a calcular)\n\nCliente: ${d.nome}\nE-mail: ${d.email}\nTelefone: ${d.telefone}\nCEP: ${d.cep}\nEndereço: ${d.endereco}, ${d.cidade}/${d.uf}\nPagamento preferido: ${d.pagamento}${d.obs ? "\nObservações: " + d.obs : ""}`;
      try { localStorage.setItem("fn_last_order", msg); } catch (err) {}
      if (C.formEndpoint) fetch(C.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ assunto: "Novo pedido — " + C.marca, ...d, pedido: msg }) }).catch(() => {});
      $("#cart-full").style.display = "none";
      conf.style.display = "";
      $("#order-text").textContent = msg;
      const wa = $("#send-wa"), ml = $("#send-mail");
      if (FN.waOk()) wa.href = FN.wa(msg); else wa.style.display = "none";
      if (FN.mailOk()) ml.href = FN.mail("Novo pedido — " + C.marca, msg); else ml.style.display = "none";
      if (!FN.contatoConfigurado()) $("#demo-warn").style.display = "";
      FN.cart.clear(); window.scrollTo({ top: 0, behavior: "smooth" });
    });
    $("#copy").addEventListener("click", () => { navigator.clipboard.writeText($("#order-text").textContent).then(() => FN.toast("Resumo copiado")); });
    draw();
  }

  /* ---------------- MY MOTORSPORT ART ---------------- */
  function motorsport() {
    const form = $("#brief"), conf = $("#brief-ok");
    form.addEventListener("submit", e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form).entries());
      const msg = `SOLICITAÇÃO DE ORÇAMENTO — My Motorsport Art\n\nNome: ${d.nome}\nE-mail: ${d.email}\nWhatsApp/telefone: ${d.telefone}\n\nTipo de obra: ${d.tipo}\nObjetivo: ${d.objetivo}\nTamanho aproximado: ${d.tamanho || "—"}\nFaixa de investimento: ${d.faixa || "—"}\n\nHistória / referências (carro, piloto, equipe, circuito):\n${d.historia}\n\nAutorizo o envio dos materiais: ${d.autorizo ? "sim" : "não"}`;
      if (C.formEndpoint) { const fd = new FormData(form); fd.append("assunto", "My Motorsport Art — novo briefing"); fetch(C.formEndpoint, { method: "POST", body: fd, headers: { Accept: "application/json" } }).catch(() => {}); }
      form.style.display = "none"; conf.style.display = "";
      $("#brief-text").textContent = msg;
      const wa = $("#brief-wa"), ml = $("#brief-mail");
      if (FN.waOk()) wa.href = FN.wa(msg); else wa.style.display = "none";
      if (FN.mailOk()) ml.href = FN.mail("My Motorsport Art — briefing de " + d.nome, msg); else ml.style.display = "none";
      if (!FN.contatoConfigurado()) $("#brief-warn").style.display = "";
      $("#brief-copy").onclick = () => navigator.clipboard.writeText(msg).then(() => FN.toast("Resumo copiado"));
      conf.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    ({ home, loja, produto, carrinho, motorsport }[page] || (() => {}))();
  });
})();
