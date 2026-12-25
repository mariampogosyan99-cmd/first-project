/*
 * LUAR — կայքի տրամաբանություն
 * ------------------------------------------------------------
 * CONFIG — ձեր կոնտակտային տվյալները (ԴԵՌ ՕՐԻՆԱԿԱՅԻՆ են, փոխեք իրականով)
 *   whatsapp — համարը միջազգային ձևաչափով, միայն թվեր (օր․ 37491123456)
 */
const CONFIG = {
  phone: "+374 00 000000",
  whatsapp: "37400000000",
  email: "hello@luar.example",
  instagram: "luar.chocolate"
};

(function () {
  "use strict";

  const I18N = window.LUAR_I18N;
  const PRODUCTS = window.LUAR_PRODUCTS || [];
  const LANGS = ["hy", "en", "ru"];
  const cart = loadCart();    // { productId: quantity } — պահպանվում է էջը թարմացնելուց հետո
  let lang = "hy";
  let filter = "all";
  let sort = "default";       // "default" | "asc" | "desc"

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.hy[key] || key;
  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " " + t("currency");
  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Cart storage ---------- */
  function loadCart() {
    const out = {};
    try {
      const saved = JSON.parse(localStorage.getItem("luar-cart") || "{}");
      (window.LUAR_PRODUCTS || []).forEach((p) => {
        const q = Number(saved[p.id]);
        if (Number.isInteger(q) && q > 0 && q < 100) out[p.id] = q;
      });
    } catch (e) { /* ignore */ }
    return out;
  }
  function saveCart() {
    try { localStorage.setItem("luar-cart", JSON.stringify(cart)); } catch (e) { /* ignore */ }
  }

  /* ---------- Language ---------- */
  function loadLang() {
    try {
      const saved = localStorage.getItem("luar-lang");
      if (LANGS.includes(saved)) return saved;
    } catch (e) { /* localStorage-ը կարող է հասանելի չլինել */ }
    return "hy";
  }

  function setLang(next) {
    lang = LANGS.includes(next) ? next : "hy";
    try { localStorage.setItem("luar-lang", lang); } catch (e) { /* ignore */ }
    document.documentElement.lang = lang;
    document.title = t("meta.title");
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-label]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nLabel)));
    $$(".lang button").forEach((b) => b.classList.toggle("is-active", b.dataset.lang === lang));
    renderProducts();
    renderPicker();
    updateTotal();
    clearErrors();
    if (modal.product) renderModal();
    if (pending) renderSummary();
  }

  /* ---------- Contacts ---------- */
  function renderContacts() {
    const map = {
      phone: { href: "tel:" + CONFIG.phone.replace(/[^\d+]/g, ""), text: CONFIG.phone },
      email: { href: "mailto:" + CONFIG.email, text: CONFIG.email },
      instagram: { href: "https://instagram.com/" + CONFIG.instagram, text: "@" + CONFIG.instagram }
    };
    $$("[data-contact]").forEach((a) => {
      const c = map[a.dataset.contact];
      a.href = c.href;
      $(".contact__value", a).textContent = c.text;
    });
  }

  /* ---------- Products ---------- */
  function renderProducts() {
    const grid = $("#productGrid");
    const list = PRODUCTS.filter((p) => filter === "all" || categoriesOf(p).includes(filter));
    if (sort === "asc") list.sort((a, b) => a.price - b.price);
    if (sort === "desc") list.sort((a, b) => b.price - a.price);
    grid.innerHTML = list.map((p, i) => `
      <article class="card" style="animation-delay:${i * 60}ms">
        <div class="card__media" data-open="${p.id}" title="${escapeHtml(t("shop.hint"))}">
          <img src="${escapeHtml(p.images[0])}" alt="${escapeHtml(p.name[lang])}" loading="lazy" draggable="false">
          <span class="badge badge--${p.status}">${escapeHtml(t("status." + p.status))}</span>
          <span class="card__count">⧉ ${p.images.length}</span>
          <span class="card__hint">${escapeHtml(t("shop.hint"))}</span>
        </div>
        <div class="card__body">
          <h3 class="card__title">${escapeHtml(p.name[lang])}</h3>
          <p class="card__desc">${escapeHtml(p.description[lang])}</p>
          <div class="card__foot">
            <span class="card__price">${fmt(p.price)} <small>/ ${escapeHtml(p.unit[lang])}</small></span>
            <button type="button" class="card__btn${cart[p.id] ? " is-added" : ""}" data-add="${p.id}">
              ${escapeHtml(cart[p.id] ? t("shop.added") : t("shop.add"))}
            </button>
          </div>
        </div>
      </article>`).join("");
  }

  /* ---------- Order picker ---------- */
  function renderPicker() {
    $("#orderItems").innerHTML = PRODUCTS.map((p) => `
      <div class="picker__item${cart[p.id] ? " is-selected" : ""}" data-id="${p.id}">
        <img src="${escapeHtml(p.images[0])}" alt="">
        <span class="picker__name">${escapeHtml(p.name[lang])}
          <small>${fmt(p.price)} / ${escapeHtml(p.unit[lang])}</small></span>
        <span class="qty">
          <button type="button" data-qty="-1" aria-label="−">−</button>
          <output>${cart[p.id] || 0}</output>
          <button type="button" data-qty="1" aria-label="+">+</button>
        </span>
      </div>`).join("");
  }

  function changeQty(id, delta) {
    const q = Math.max(0, Math.min(99, (cart[id] || 0) + delta));
    if (q) cart[id] = q; else delete cart[id];
    saveCart();
    const row = $(`.picker__item[data-id="${id}"]`);
    if (row) {
      $("output", row).textContent = q;
      row.classList.toggle("is-selected", q > 0);
    }
    const btn = $(`[data-add="${id}"]`);
    if (btn) {
      btn.classList.toggle("is-added", q > 0);
      btn.textContent = q ? t("shop.added") : t("shop.add");
    }
    if (modal.product && modal.product.id === id) renderModalAdd();
    updateTotal();
  }

  function categoriesOf(p) {
    return Array.isArray(p.category) ? p.category : [p.category];
  }

  /* ---------- Product modal (կրկնակի սեղմում նկարի վրա) ---------- */
  const modal = { product: null, index: 0, lastFocus: null };

  function openModal(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    modal.product = p;
    modal.index = 0;
    modal.lastFocus = document.activeElement;
    renderModal();
    $("#productModal").hidden = false;
    document.body.classList.add("modal-open");
    $(".modal__close").focus();
  }

  function closeModal() {
    if (!modal.product) return;
    $("#productModal").hidden = true;
    document.body.classList.remove("modal-open");
    modal.product = null;
    if (modal.lastFocus) modal.lastFocus.focus();
  }

  function renderModal() {
    const p = modal.product;
    $("#modalTitle").textContent = p.name[lang];
    $("#modalDesc").textContent = p.description[lang];
    $("#modalPrice").innerHTML = `${fmt(p.price)} <small>/ ${escapeHtml(p.unit[lang])}</small>`;
    const badge = $("#modalBadge");
    badge.className = `badge badge--${p.status}`;
    badge.textContent = t("status." + p.status);
    $("#modalThumbs").innerHTML = p.images.map((src, i) =>
      `<button type="button" data-thumb="${i}" aria-label="${i + 1}"><img src="${escapeHtml(src)}" alt=""></button>`).join("");
    showImage(modal.index);
    renderModalAdd();
  }

  function renderModalAdd() {
    const q = cart[modal.product.id] || 0;
    $("#modalAdd").textContent = q ? `${t("shop.added")} (${q})` : t("shop.add");
  }

  function showImage(i) {
    const imgs = modal.product.images;
    modal.index = (i + imgs.length) % imgs.length;
    const img = $("#modalImage");
    img.src = imgs[modal.index];
    img.alt = `${modal.product.name[lang]} — ${modal.index + 1}/${imgs.length}`;
    $$("#modalThumbs button").forEach((b, n) => b.classList.toggle("is-active", n === modal.index));
  }

  function cartItems() {
    return PRODUCTS.filter((p) => cart[p.id]).map((p) => ({ p, q: cart[p.id] }));
  }

  function updateTotal() {
    const items = cartItems();
    const sum = items.reduce((s, { p, q }) => s + p.price * q, 0);
    const count = items.reduce((s, { q }) => s + q, 0);
    $("#orderTotal").textContent = fmt(sum);
    // Լողացող զամբյուղ
    const fab = $("#cartFab");
    const wasHidden = fab.hidden;
    fab.hidden = count === 0;
    $("#cartCount").textContent = count;
    $("#cartTotal").textContent = fmt(sum);
    if (!wasHidden && count) { fab.classList.remove("is-bump"); void fab.offsetWidth; fab.classList.add("is-bump"); }
    return sum;
  }

  /* ---------- Order summary (ուղարկելուց առաջ) ---------- */
  let pending = null;   // { data, via }

  function openSummary(data, via) {
    pending = { data, via };
    renderSummary();
    $("#summaryModal").hidden = false;
    document.body.classList.add("modal-open");
    $("#summaryConfirm").focus();
  }

  function closeSummary() {
    if (!pending) return;
    pending = null;
    $("#summaryModal").hidden = true;
    if (!modal.product) document.body.classList.remove("modal-open");
  }

  function renderSummary() {
    const { data, via } = pending;
    $("#summaryItems").innerHTML = cartItems().map(({ p, q }) => `
      <li><img src="${escapeHtml(p.images[0])}" alt="">
        <span>${escapeHtml(p.name[lang])}<small>${escapeHtml(p.unit[lang])} × ${q}</small></span>
        <strong>${fmt(p.price * q)}</strong></li>`).join("");
    $("#summaryTotal").textContent = fmt(updateTotal());
    const rows = [
      [t("msg.name"), data.name],
      [t("msg.phone"), data.phone],
      [t("msg.email"), data.email],
      [t("msg.date"), data.date],
      [t("msg.method"), t(data.method === "delivery" ? "form.delivery" : "form.pickup")],
      [t("msg.address"), data.method === "delivery" ? data.address : ""],
      [t("msg.comment"), data.comment],
      [t("summary.via"), t(via === "whatsapp" ? "summary.viaWa" : "summary.viaEmail")]
    ].filter(([, v]) => v);
    $("#summaryDetails").innerHTML = rows.map(([k, v]) => `<dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd>`).join("");
    const btn = $("#summaryConfirm");
    btn.classList.toggle("btn--wa", via === "whatsapp");
    btn.classList.toggle("btn--dark", via !== "whatsapp");
  }

  function sendOrder() {
    const { data, via } = pending;
    const text = buildMessage(data);
    closeSummary();
    if (via === "whatsapp") {
      window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    } else {
      window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(t("msg.subject") + " — " + data.name)}&body=${encodeURIComponent(text)}`;
    }
    toast(t("summary.sent"));
  }

  /* ---------- Validation ---------- */
  function setError(name, key) {
    const el = $(`[data-err="${name}"]`);
    if (!el) return;
    el.textContent = key ? t(key) : "";
    el.closest(".field").classList.toggle("has-error", !!key);
  }
  function clearErrors() { ["name", "phone", "items", "address", "date"].forEach((n) => setError(n, null)); }

  function validate(data) {
    clearErrors();
    let ok = true;
    if (data.name.length < 2) { setError("name", "form.err.name"); ok = false; }
    if (data.phone.replace(/\D/g, "").length < 8) { setError("phone", "form.err.phone"); ok = false; }
    if (!cartItems().length) { setError("items", "form.err.items"); ok = false; }
    if (data.method === "delivery" && data.address.length < 4) { setError("address", "form.err.address"); ok = false; }
    if (data.date && data.date < todayISO()) { setError("date", "form.err.date"); ok = false; }
    return ok;
  }

  function todayISO() {
    const d = new Date();
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }

  /* ---------- Message ---------- */
  function buildMessage(data) {
    const lines = [t("msg.greeting"), ""];
    lines.push(`${t("msg.name")}: ${data.name}`);
    lines.push(`${t("msg.phone")}: ${data.phone}`);
    if (data.email) lines.push(`${t("msg.email")}: ${data.email}`);
    lines.push("", `${t("msg.items")}:`);
    cartItems().forEach(({ p, q }) => {
      lines.push(`• ${p.name[lang]} (${p.unit[lang]}) × ${q} = ${fmt(p.price * q)}`);
    });
    lines.push(`${t("msg.total")}: ${fmt(updateTotal())}`, "");
    if (data.date) lines.push(`${t("msg.date")}: ${data.date}`);
    lines.push(`${t("msg.method")}: ${t(data.method === "delivery" ? "form.delivery" : "form.pickup")}`);
    if (data.method === "delivery") lines.push(`${t("msg.address")}: ${data.address}`);
    if (data.comment) lines.push(`${t("msg.comment")}: ${data.comment}`);
    return lines.join("\n");
  }

  function readForm(form) {
    const f = new FormData(form);
    const get = (k) => String(f.get(k) || "").trim();
    return {
      name: get("name"), phone: get("phone"), email: get("email"),
      date: get("date"), method: get("method") || "pickup",
      address: get("address"), comment: get("comment")
    };
  }

  function toast(text) {
    const el = $("#toast");
    el.textContent = text;
    el.classList.add("is-visible");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => el.classList.remove("is-visible"), 2200);
  }

  /* ---------- Events ---------- */
  function bindEvents() {
    $$(".lang button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));

    $$(".filter").forEach((b) => b.addEventListener("click", () => {
      filter = b.dataset.filter;
      $$(".filter").forEach((x) => x.classList.toggle("is-active", x === b));
      renderProducts();
    }));

    // Կրկնակի սեղմում (համակարգիչ) և կրկնակի հպում (հեռախոս) → պատուհան
    const grid = $("#productGrid");
    grid.addEventListener("dblclick", (e) => {
      const media = e.target.closest("[data-open]");
      if (media) openModal(media.dataset.open);
    });
    let lastTap = { id: null, time: 0 };
    grid.addEventListener("touchend", (e) => {
      const media = e.target.closest("[data-open]");
      if (!media) return;
      const now = Date.now();
      if (lastTap.id === media.dataset.open && now - lastTap.time < 350) {
        e.preventDefault();
        openModal(media.dataset.open);
        lastTap = { id: null, time: 0 };
      } else {
        lastTap = { id: media.dataset.open, time: now };
      }
    });

    const modalEl = $("#productModal");
    modalEl.addEventListener("click", (e) => {
      if (e.target === modalEl || e.target.closest("[data-modal-close]")) return closeModal();
      const step = e.target.closest("[data-step]");
      if (step) return showImage(modal.index + Number(step.dataset.step));
      const thumb = e.target.closest("[data-thumb]");
      if (thumb) return showImage(Number(thumb.dataset.thumb));
    });
    $("#modalAdd").addEventListener("click", () => {
      changeQty(modal.product.id, 1);
      toast(`${modal.product.name[lang]} — ${t("shop.added")}`);
    });
    document.addEventListener("keydown", (e) => {
      if (pending) { if (e.key === "Escape") closeSummary(); return; }
      if (!modal.product) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") showImage(modal.index + 1);
      if (e.key === "ArrowLeft") showImage(modal.index - 1);
    });

    // Մատով սահեցում (swipe) պատուհանի նկարի վրա
    const stage = $(".modal__stage");
    let touchX = null;
    stage.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      if (touchX === null || !modal.product) return;
      const dx = e.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) > 40) showImage(modal.index + (dx < 0 ? 1 : -1));
    });

    // Պատվերի ամփոփում
    const summaryEl = $("#summaryModal");
    summaryEl.addEventListener("click", (e) => {
      if (e.target === summaryEl || e.target.closest("[data-summary-close]")) closeSummary();
    });
    $("#summaryConfirm").addEventListener("click", sendOrder);

    // Զամբյուղի կոճակը թաքնվում է, երբ պատվերի ձևն արդեն էկրանին է
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        $("#cartFab").classList.toggle("is-away", entry.isIntersecting);
      }, { threshold: 0.15 }).observe($("#order"));
    }

    // Դասավորում ըստ գնի
    $("#sortSelect").addEventListener("change", (e) => {
      sort = e.target.value;
      renderProducts();
    });

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-add]");
      if (!btn) return;
      changeQty(btn.dataset.add, 1);
      const p = PRODUCTS.find((x) => x.id === btn.dataset.add);
      toast(`${p.name[lang]} — ${t("shop.added")}`);
    });

    $("#orderItems").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-qty]");
      if (!btn) return;
      changeQty(btn.closest(".picker__item").dataset.id, Number(btn.dataset.qty));
      setError("items", null);
    });

    const form = $("#orderForm");
    form.addEventListener("change", (e) => {
      if (e.target.name === "method") $("#addressField").hidden = e.target.value !== "delivery";
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = readForm(form);
      if (!validate(data)) {
        const firstErr = $(".has-error", form);
        if (firstErr) firstErr.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      const via = (e.submitter && e.submitter.dataset.send) || "email";
      openSummary(data, via);
    });

    const burger = $("#burger"), nav = $("#nav");
    burger.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
    });
    $$("a", nav).forEach((a) => a.addEventListener("click", () => {
      nav.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
    }));
  }

  /* ---------- Init ---------- */
  $("#year").textContent = new Date().getFullYear();
  $('input[name="date"]').min = todayISO();
  renderContacts();
  bindEvents();
  setLang(loadLang());
})();
