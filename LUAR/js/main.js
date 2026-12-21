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
  const cart = {};            // { productId: quantity }
  let lang = "hy";
  let filter = "all";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.hy[key] || key;
  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " " + t("currency");
  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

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
    $$(".lang button").forEach((b) => b.classList.toggle("is-active", b.dataset.lang === lang));
    renderProducts();
    renderPicker();
    updateTotal();
    clearErrors();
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
    const list = PRODUCTS.filter((p) => filter === "all" || p.category === filter);
    grid.innerHTML = list.map((p, i) => `
      <article class="card" style="animation-delay:${i * 60}ms">
        <div class="card__media">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name[lang])}" loading="lazy">
          <span class="badge badge--${p.status}">${escapeHtml(t("status." + p.status))}</span>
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
        <img src="${escapeHtml(p.image)}" alt="">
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
    updateTotal();
  }

  function cartItems() {
    return PRODUCTS.filter((p) => cart[p.id]).map((p) => ({ p, q: cart[p.id] }));
  }

  function updateTotal() {
    const sum = cartItems().reduce((s, { p, q }) => s + p.price * q, 0);
    $("#orderTotal").textContent = fmt(sum);
    return sum;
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

    $("#productGrid").addEventListener("click", (e) => {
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
      const text = buildMessage(data);
      const via = e.submitter && e.submitter.dataset.send;
      if (via === "whatsapp") {
        window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      } else {
        window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(t("msg.subject") + " — " + data.name)}&body=${encodeURIComponent(text)}`;
      }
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
